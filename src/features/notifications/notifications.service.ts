/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable, Logger } from '@nestjs/common';
import { NotificationType } from '@prisma/client';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { LanguageCode } from 'src/utils/enums';
import { buildCursorPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { DatabaseService } from 'src/database/database.service';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { DeleteNotificationsDto } from './dto/requests/delete-notifications.dto';
import { GetNotificationsQueryDto } from './dto/requests/get-notifications.dto';
import { RegisterDeviceTokenDto } from './dto/requests/register-device-token.dto';
import { NotificationDto } from './dto/responses/notification.dto';
import {
  LocalizedText,
  SendNotificationPayload,
} from './interfaces/notification.interface';
import { FcmProvider } from './providers/fcm.provider';
import { SseProvider } from './providers/sse.provider';

/* -------------------------------------------------------------------------- */
/*                           Notifications Service                            */
/* -------------------------------------------------------------------------- */

type RawNotification = {
  id: string;
  type: NotificationType;
  titleI18n: unknown; // { fr: string; en: string; ar: string }
  bodyI18n: unknown;
  data: unknown;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
};

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly db: DatabaseService,
    private readonly fcm: FcmProvider,
    private readonly sse: SseProvider,
  ) {}

  /* ─────────────────────────────── send ─────────────────────────────────── */

  async send(payload: SendNotificationPayload): Promise<void> {
    const storeInDb =
      payload.delivery === 'IN_APP' || payload.delivery === 'BOTH';
    const sendPush = payload.delivery === 'PUSH' || payload.delivery === 'BOTH';
    const isWeb = payload.channel === 'WEB' || payload.channel === 'ALL';
    const isMobile = payload.channel === 'MOBILE' || payload.channel === 'ALL';

    // 1. Persist to DB (in-app feed)
    let notification: RawNotification | null = null;
    if (storeInDb) {
      notification = await this.db.notification.create({
        data: {
          userId: payload.userId,
          type: payload.type,
          titleI18n: payload.titleI18n,
          bodyI18n: payload.bodyI18n,
          data: payload.data ?? {},
        },
      });
    }

    // 2. SSE — real-time push to web dashboard
    // Emitted for WEB/ALL channels regardless of delivery type so connected
    // backoffice sessions get an instant bell update.
    if (isWeb) {
      const sseData = notification
        ? {
            id: notification.id,
            type: notification.type,
            titleI18n: notification.titleI18n,
            bodyI18n: notification.bodyI18n,
            data: notification.data,
            isRead: false,
            createdAt: notification.createdAt,
          }
        : {
            type: payload.type,
            titleI18n: payload.titleI18n,
            bodyI18n: payload.bodyI18n,
            data: payload.data ?? null,
          };
      this.sse.emit(payload.userId, sseData);
    }

    // 3. FCM — push to mobile device tokens
    if (sendPush && isMobile) {
      const tokens = await this.db.deviceToken.findMany({
        where: { userId: payload.userId, isActive: true },
        select: { token: true, language: true },
      });
      if (tokens.length > 0) {
        const byLang = tokens.reduce<Record<string, string[]>>((acc, t) => {
          const lang = t.language.toLowerCase() as 'fr' | 'en' | 'ar';
          (acc[lang] ??= []).push(t.token);
          return acc;
        }, {});

        Promise.all(
          Object.entries(byLang).map(([lang, toks]) =>
            this.fcm
              .sendToTokens(
                toks,
                payload.titleI18n,
                payload.bodyI18n,
                payload.data,
                lang as 'fr' | 'en' | 'ar',
              )
              .catch((err) => this.logger.warn('FCM dispatch error', err)),
          ),
        ).catch(() => undefined);
      }
    }
  }

  /* ─────────────────────────── getNotifications ──────────────────────────── */

  async getNotifications(userId: string, query: GetNotificationsQueryDto) {
    const { cursor, limit, unreadOnly, lang = LanguageCode.FR } = query;

    const raw = await this.db.notification.findMany({
      where: { userId, ...(unreadOnly ? { isRead: false } : {}) },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(raw, limit);

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((n) => this.format(n, lang)),
    };
  }

  /* ─────────────────────────── getUnreadCount ────────────────────────────── */

  async getUnreadCount(userId: string): Promise<number> {
    return this.db.notification.count({ where: { userId, isRead: false } });
  }

  /* ──────────────────────────── markAsRead ───────────────────────────────── */

  async markAsRead(userId: string, notificationId: string): Promise<void> {
    await this.db.notification.updateMany({
      where: { id: notificationId, userId, isRead: false },
      data: { isRead: true, readAt: new Date() },
    });
  }

  /* ─────────────────────────── markAllAsRead ─────────────────────────────── */

  async markAllAsRead(userId: string): Promise<void> {
    await this.db.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true, readAt: new Date() },
    });
  }

  /* ──────────────────────── deleteNotifications ──────────────────────────── */

  async deleteNotifications(
    userId: string,
    dto: DeleteNotificationsDto,
  ): Promise<DeleteResponseDto> {
    const found = await this.db.notification.findMany({
      where: { id: { in: dto.notificationsIds }, userId },
      select: { id: true },
    });

    if (found.length !== dto.notificationsIds.length) {
      throw new AppException(ERRORS.notification.notFound);
    }

    const { count } = await this.db.notification.deleteMany({
      where: { id: { in: dto.notificationsIds }, userId },
    });
    return { deletedCount: count };
  }

  /* ───────────────────────── registerDeviceToken ─────────────────────────── */

  async registerDeviceToken(
    userId: string,
    dto: RegisterDeviceTokenDto,
  ): Promise<void> {
    await this.db.deviceToken.upsert({
      where: { token: dto.token },
      create: {
        userId,
        token: dto.token,
        platform: dto.platform,
        language: dto.language,
      },
      update: {
        userId,
        isActive: true,
        platform: dto.platform,
        language: dto.language,
      },
    });
  }

  /* ────────────────────────── removeDeviceToken ──────────────────────────── */

  async removeDeviceToken(userId: string, token: string): Promise<void> {
    await this.db.deviceToken.updateMany({
      where: { userId, token },
      data: { isActive: false },
    });
  }

  /* ──────────────────────── updateDeviceTokenLanguage ────────────────────── */

  async updateDeviceTokenLanguage(
    userId: string,
    token: string,
    language: LanguageCode,
  ): Promise<void> {
    await this.db.deviceToken.updateMany({
      where: { userId, token },
      data: { language },
    });
  }

  /* ──────────────────────────── format ───────────────────────────────────── */

  private format(
    n: RawNotification,
    lang: LanguageCode = LanguageCode.FR,
  ): NotificationDto {
    const key = lang.toLowerCase() as 'fr' | 'en' | 'ar';
    const t = n.titleI18n as LocalizedText;
    const b = n.bodyI18n as LocalizedText;
    return {
      id: n.id,
      type: n.type,
      title: t[key] ?? t.fr,
      body: b[key] ?? b.fr,
      data: (n.data as Record<string, unknown>) ?? null,
      isRead: n.isRead,
      readAt: n.readAt,
      createdAt: n.createdAt,
    };
  }
}
