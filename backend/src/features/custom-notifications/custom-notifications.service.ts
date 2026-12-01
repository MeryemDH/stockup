/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import {
  CustomNotificationStatus,
  LanguageCode,
  NotificationType,
  Role,
} from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { FcmProvider } from '../notifications/providers/fcm.provider';
import { CreateCustomNotificationDto } from './dto/requests/create-custom-notification.dto';
import { UpdateCustomNotificationDto } from './dto/requests/update-custom-notification.dto';
import { GetCustomNotificationsDto } from './dto/requests/get-custom-notifications.dto';
import type { CreateCustomNotificationResponseDto } from './dto/responses/create-custom-notification.dto';
import {
  CustomNotificationDto,
  GetCustomNotificationsResponseDto,
} from './dto/responses/get-custom-notifications.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { DeleteNotificationsDto } from '../notifications/dto/requests/delete-notifications.dto';
import { NOTIF_INCLUDE, RawCustomNotification, RawTranslation } from './types';
import { UpdateCustomNotificationResponseDto } from './dto/responses/update-custom-notification.dto';
import { CustomNotificationsStatsResponseDto } from './dto/responses/get-custom-notifications-stats.dto';

/* -------------------------------------------------------------------------- */
/*                         Custom Notifications Service                       */
/* -------------------------------------------------------------------------- */

@Injectable()
export class CustomNotificationsService {
  private readonly logger = new Logger(CustomNotificationsService.name);

  constructor(
    private readonly db: DatabaseService,
    private readonly fcm: FcmProvider,
    private readonly i18n: I18nService,
  ) {}

  /* ─── Create ──────────────────────────────────────────────────────────── */

  async create(
    userId: string,
    dto: CreateCustomNotificationDto,
  ): Promise<CreateCustomNotificationResponseDto> {
    const scheduledAt = new Date(dto.scheduledAt);
    if (scheduledAt < new Date()) {
      throw new AppException(ERRORS.customNotification.scheduledInPast);
    }

    const hasBody = dto.bodyFr || dto.bodyAr;
    const [titleKeyId, bodyKeyId] = await Promise.all([
      this.i18n.createTranslationKey({
        FR: dto.titleFr,
        AR: dto.titleAr,
      }),
      hasBody
        ? this.i18n.createTranslationKey({
            FR: dto.bodyFr ?? '',
            AR: dto.bodyAr ?? '',
          })
        : Promise.resolve(undefined),
    ]);

    const notification = await this.db.customNotification.create({
      data: {
        titleKeyId,
        bodyKeyId,
        imageUrl: dto.imageUrl,
        scheduledAt,
        createdById: userId,
      },
    });

    return {
      id: notification.id,
      titleKeyId: notification.titleKeyId,
      bodyKeyId: notification.bodyKeyId,
      imageUrl: notification.imageUrl,
      scheduledAt: notification.scheduledAt,
      status: notification.status,
      createdById: notification.createdById,
      createdAt: notification.createdAt,
      updatedAt: notification.updatedAt,
    };
  }

  /* ─── Find all (paginated) ────────────────────────────────────────────── */

  async findAll(
    query: GetCustomNotificationsDto,
  ): Promise<GetCustomNotificationsResponseDto> {
    const { page, limit, status, search } = query;
    const skip = (page - 1) * limit;
    const where = {
      ...(status && { status }),
      ...(search && {
        OR: [
          {
            titleKey: {
              translations: {
                some: {
                  text: { contains: search, mode: 'insensitive' as const },
                },
              },
            },
          },
          {
            bodyKey: {
              translations: {
                some: {
                  text: { contains: search, mode: 'insensitive' as const },
                },
              },
            },
          },
        ],
      }),
    };

    const [total, items, pushRecipientCount] = await Promise.all([
      this.db.customNotification.count({ where }),
      this.db.customNotification.findMany({
        where,
        skip,
        take: limit,
        orderBy: { scheduledAt: 'desc' },
        include: NOTIF_INCLUDE,
      }),
      this.db.deviceToken.count({ where: { isActive: true } }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: (items as RawCustomNotification[]).map((n) =>
        this.format(n, pushRecipientCount),
      ),
    };
  }

  /* ─── Update ──────────────────────────────────────────────────────────── */

  async update(
    id: string,
    dto: UpdateCustomNotificationDto,
  ): Promise<UpdateCustomNotificationResponseDto> {
    const existing = await this.db.customNotification.findUnique({
      where: { id },
      select: {
        status: true,
        titleKeyId: true,
        bodyKeyId: true,
        scheduledAt: true,
      },
    });

    if (!existing) throw new AppException(ERRORS.customNotification.notFound);
    if (existing.status !== CustomNotificationStatus.SCHEDULED) {
      throw new AppException(ERRORS.customNotification.cannotEditSent);
    }

    const scheduledAt = dto.scheduledAt ? new Date(dto.scheduledAt) : undefined;
    if (scheduledAt && scheduledAt < new Date()) {
      throw new AppException(ERRORS.customNotification.scheduledInPast);
    }

    await Promise.all([
      (dto.titleFr || dto.titleAr) &&
        existing.titleKeyId &&
        this.i18n.updateTranslationKey(existing.titleKeyId, {
          ...(dto.titleFr && { FR: dto.titleFr }),
          ...(dto.titleAr && { AR: dto.titleAr }),
        }),
      (dto.bodyFr || dto.bodyAr) &&
        existing.bodyKeyId &&
        this.i18n.updateTranslationKey(existing.bodyKeyId, {
          ...(dto.bodyFr && { FR: dto.bodyFr }),
          ...(dto.bodyAr && { AR: dto.bodyAr }),
        }),
    ]);

    const updated = await this.db.customNotification.update({
      where: { id },
      data: {
        ...(dto.imageUrl !== undefined && { imageUrl: dto.imageUrl }),
        ...(scheduledAt && { scheduledAt }),
      },
      include: NOTIF_INCLUDE,
    });

    return {
      id: updated.id,
      titleKeyId: updated.titleKeyId,
      bodyKeyId: updated.bodyKeyId,
      imageUrl: updated.imageUrl,
      scheduledAt: updated.scheduledAt,
      status: updated.status,
      createdById: updated.createdById,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    };
  }

  /* ─── Delete (one or many) ────────────────────────────────────────────── */

  async delete(dto: DeleteNotificationsDto): Promise<DeleteResponseDto> {
    const notifs = await this.db.customNotification.findMany({
      where: { id: { in: dto.notificationsIds } },
      select: { titleKeyId: true, bodyKeyId: true },
    });

    if (notifs.length !== dto.notificationsIds.length) {
      throw new AppException(ERRORS.customNotification.notFound);
    }

    await this.db.customNotification.deleteMany({
      where: { id: { in: dto.notificationsIds } },
    });

    await Promise.all(
      notifs.flatMap((n) => [
        this.i18n.deleteTranslationKey(n.titleKeyId),
        ...(n.bodyKeyId ? [this.i18n.deleteTranslationKey(n.bodyKeyId)] : []),
      ]),
    );

    return { deletedCount: notifs.length };
  }

  /* ─── Cron: dispatch scheduled notifications every minute ────────────── */

  @Cron(CronExpression.EVERY_MINUTE)
  async dispatchScheduled(): Promise<void> {
    try {
      const due = await this.db.customNotification.findMany({
        where: {
          status: CustomNotificationStatus.SCHEDULED,
          scheduledAt: { lte: new Date() },
        },
        include: NOTIF_INCLUDE,
      });

      if (due.length === 0) return;

      const activeCustomers = await this.db.user.findMany({
        where: { role: Role.CUSTOMER, accountStatus: 'ACTIVE' },
        select: {
          id: true,
          deviceTokens: {
            where: { isActive: true },
            select: { token: true, language: true },
          },
        },
      });

      const allTokens = activeCustomers.flatMap((u) => u.deviceTokens);
      const tokensByLang = allTokens.reduce<Record<string, string[]>>(
        (acc, t) => {
          const raw = t.language.toLowerCase() as 'fr' | 'en' | 'ar';
          const lang = raw === 'en' ? 'fr' : raw;
          (acc[lang] ??= []).push(t.token);
          return acc;
        },
        {},
      );
      const userIds = activeCustomers.map((u) => u.id);

      for (const notif of due as RawCustomNotification[]) {
        const titleFr = this.getText(
          notif.titleKey.translations,
          LanguageCode.FR,
        );
        const titleAr = this.getText(
          notif.titleKey.translations,
          LanguageCode.AR,
        );
        const bodyFr = notif.bodyKey
          ? this.getText(notif.bodyKey.translations, LanguageCode.FR)
          : '';
        const bodyAr = notif.bodyKey
          ? this.getText(notif.bodyKey.translations, LanguageCode.AR)
          : '';

        const titleI18n = { fr: titleFr, ar: titleAr };
        const bodyI18n = { fr: bodyFr, ar: bodyAr };

        try {
          if (Object.keys(tokensByLang).length > 0) {
            await Promise.all(
              Object.entries(tokensByLang).map(([lang, toks]) =>
                this.fcm.sendToTokens(
                  toks,
                  { fr: titleFr, ar: titleAr },
                  { fr: bodyFr, ar: bodyAr },
                  { ...(notif.imageUrl && { imageUrl: notif.imageUrl }) },
                  lang as 'fr' | 'ar',
                ),
              ),
            );
          }

          if (userIds.length > 0) {
            await this.db.notification.createMany({
              data: userIds.map((userId) => ({
                userId,
                type: NotificationType.PROMOTION,
                titleI18n,
                bodyI18n,
              })),
            });
          }

          await this.db.customNotification.update({
            where: { id: notif.id },
            data: { status: CustomNotificationStatus.SENT, sentAt: new Date() },
          });

          const totalTokens = Object.values(tokensByLang).reduce(
            (sum, t) => sum + t.length,
            0,
          );
          this.logger.log(
            `Custom notification ${notif.id} dispatched to ${totalTokens} token(s), ${userIds.length} in-app record(s) created`,
          );
        } catch (err) {
          this.logger.error(`Failed to dispatch notification ${notif.id}`, err);
          await this.db.customNotification.update({
            where: { id: notif.id },
            data: { status: CustomNotificationStatus.FAILED },
          });
        }
      }
    } catch (err) {
      this.logger.warn(
        'dispatchScheduled skipped — DB connection error',
        err instanceof Error ? err.message : err,
      );
    }
  }

  /* ─── Helpers ─────────────────────────────────────────────────────────── */

  private getText(translations: RawTranslation[], lang: LanguageCode): string {
    return translations.find((t) => t.language === lang)?.text ?? '';
  }

  private format(
    n: RawCustomNotification,
    pushRecipientCount?: number,
  ): CustomNotificationDto {
    return {
      id: n.id,
      titleI18n: this.i18n.buildDisplayName(n.titleKey)!,
      bodyI18n: n.bodyKey
        ? (this.i18n.buildDisplayName(n.bodyKey) ?? null)
        : null,
      imageUrl: n.imageUrl,
      scheduledAt: n.scheduledAt,
      status: n.status,
      sentAt: n.sentAt,
      pushRecipientCount:
        n.status === CustomNotificationStatus.SENT
          ? (pushRecipientCount ?? null)
          : null,
      createdById: n.createdById,
      createdAt: n.createdAt,
      updatedAt: n.updatedAt,
    };
  }

  /* ======================== getStats ======================== */
  async getStats(): Promise<CustomNotificationsStatsResponseDto> {
    const [total, scheduled, sent, failed] = await this.db.$transaction([
      this.db.customNotification.count(),
      this.db.customNotification.count({ where: { status: 'SCHEDULED' } }),
      this.db.customNotification.count({ where: { status: 'SENT' } }),
      this.db.customNotification.count({ where: { status: 'FAILED' } }),
    ]);
    return { total, scheduled, sent, failed };
  }
}
