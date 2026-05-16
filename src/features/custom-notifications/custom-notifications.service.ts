/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CustomNotificationStatus, Role } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { FcmProvider } from '../notifications/providers/fcm.provider';
import { CreateCustomNotificationDto } from './dto/requests/create-custom-notification.dto';
import { UpdateCustomNotificationDto } from './dto/requests/update-custom-notification.dto';
import { DeleteManyCustomNotificationsDto } from './dto/requests/delete-many-custom-notifications.dto';
import { GetCustomNotificationsDto } from './dto/requests/get-custom-notifications.dto';
import type {
  CustomNotificationDto,
  GetCustomNotificationsResponseDto,
} from './dto/responses/custom-notification.dto';

/* -------------------------------------------------------------------------- */
/*                         Custom Notifications Service                       */
/* -------------------------------------------------------------------------- */

@Injectable()
export class CustomNotificationsService {
  private readonly logger = new Logger(CustomNotificationsService.name);

  constructor(
    private readonly db: DatabaseService,
    private readonly fcm: FcmProvider,
  ) {}

  /* ─── Create ──────────────────────────────────────────────────────────── */

  async create(
    userId: string,
    dto: CreateCustomNotificationDto,
  ): Promise<CustomNotificationDto> {
    const scheduledAt = new Date(dto.scheduledAt);
    if (scheduledAt <= new Date()) {
      throw new AppException(ERRORS.customNotification.scheduledInPast);
    }

    const notification = await this.db.customNotification.create({
      data: {
        titleI18n: { fr: dto.titleFr, ar: dto.titleAr },
        bodyI18n: { fr: dto.bodyFr, ar: dto.bodyAr },
        imageUrl: dto.imageUrl ?? null,
        scheduledAt,
        createdById: userId,
      },
    });

    return this.format(notification);
  }

  /* ─── Find all (paginated) ────────────────────────────────────────────── */

  async findAll(
    query: GetCustomNotificationsDto,
  ): Promise<GetCustomNotificationsResponseDto> {
    const { page, limit, status } = query;
    const skip = (page - 1) * limit;

    const where = status ? { status } : {};

    const [total, items] = await Promise.all([
      this.db.customNotification.count({ where }),
      this.db.customNotification.findMany({
        where,
        skip,
        take: limit,
        orderBy: { scheduledAt: 'desc' },
      }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: items.map((n) => this.format(n)),
    };
  }

  /* ─── Update ──────────────────────────────────────────────────────────── */

  async update(
    id: string,
    dto: UpdateCustomNotificationDto,
  ): Promise<CustomNotificationDto> {
    const existing = await this.db.customNotification.findUnique({
      where: { id },
    });

    if (!existing) throw new AppException(ERRORS.customNotification.notFound);
    if (existing.status !== CustomNotificationStatus.SCHEDULED) {
      throw new AppException(ERRORS.customNotification.cannotEditSent);
    }

    const scheduledAt = dto.scheduledAt ? new Date(dto.scheduledAt) : undefined;
    if (scheduledAt && scheduledAt <= new Date()) {
      throw new AppException(ERRORS.customNotification.scheduledInPast);
    }

    const current = existing.titleI18n as { fr: string; ar: string };
    const currentBody = existing.bodyI18n as { fr: string; ar: string };

    const updated = await this.db.customNotification.update({
      where: { id },
      data: {
        titleI18n: {
          fr: dto.titleFr ?? current.fr,
          ar: dto.titleAr ?? current.ar,
        },
        bodyI18n: {
          fr: dto.bodyFr ?? currentBody.fr,
          ar: dto.bodyAr ?? currentBody.ar,
        },
        ...(dto.imageUrl !== undefined && { imageUrl: dto.imageUrl }),
        ...(scheduledAt && { scheduledAt }),
      },
    });

    return this.format(updated);
  }

  /* ─── Delete (one or many) ────────────────────────────────────────────── */

  async delete(dto: DeleteManyCustomNotificationsDto): Promise<void> {
    await this.db.customNotification.deleteMany({
      where: { id: { in: dto.ids } },
    });
  }

  /* ─── Cron: dispatch scheduled notifications every minute ────────────── */

  @Cron(CronExpression.EVERY_MINUTE)
  async dispatchScheduled(): Promise<void> {
    const due = await this.db.customNotification.findMany({
      where: {
        status: CustomNotificationStatus.SCHEDULED,
        scheduledAt: { lte: new Date() },
      },
    });

    if (due.length === 0) return;

    const customers = await this.db.user.findMany({
      where: { role: Role.CUSTOMER, accountStatus: 'ACTIVE' },
      select: { id: true },
    });

    const customerIds = customers.map((c) => c.id);

    const tokens = await this.db.deviceToken.findMany({
      where: { userId: { in: customerIds }, isActive: true },
      select: { token: true },
    });

    const tokenList = tokens.map((t) => t.token);

    for (const notif of due) {
      const titleI18n = notif.titleI18n as { fr: string; ar: string };
      const bodyI18n = notif.bodyI18n as { fr: string; ar: string };

      try {
        if (tokenList.length > 0) {
          await this.fcm.sendToTokens(
            tokenList,
            { fr: titleI18n.fr, en: titleI18n.fr, ar: titleI18n.ar },
            { fr: bodyI18n.fr, en: bodyI18n.fr, ar: bodyI18n.ar },
            { ...(notif.imageUrl && { imageUrl: notif.imageUrl }) },
          );
        }

        await this.db.customNotification.update({
          where: { id: notif.id },
          data: { status: CustomNotificationStatus.SENT, sentAt: new Date() },
        });

        this.logger.log(
          `Custom notification ${notif.id} dispatched to ${tokenList.length} token(s)`,
        );
      } catch (err) {
        this.logger.error(`Failed to dispatch notification ${notif.id}`, err);
        await this.db.customNotification.update({
          where: { id: notif.id },
          data: { status: CustomNotificationStatus.FAILED },
        });
      }
    }
  }

  /* ─── Format ──────────────────────────────────────────────────────────── */

  private format(n: {
    id: string;
    titleI18n: unknown;
    bodyI18n: unknown;
    imageUrl: string | null;
    scheduledAt: Date;
    status: CustomNotificationStatus;
    sentAt: Date | null;
    createdById: string;
    createdAt: Date;
    updatedAt: Date;
  }): CustomNotificationDto {
    return {
      id: n.id,
      titleI18n: n.titleI18n as { fr: string; ar: string },
      bodyI18n: n.bodyI18n as { fr: string; ar: string },
      imageUrl: n.imageUrl,
      scheduledAt: n.scheduledAt,
      status: n.status,
      sentAt: n.sentAt,
      createdById: n.createdById,
      createdAt: n.createdAt,
      updatedAt: n.updatedAt,
    };
  }
}
