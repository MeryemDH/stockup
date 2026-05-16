import { NotificationType } from '@prisma/client';

export type LocalizedText = { fr: string; en: string; ar: string };

export type NotificationTargetChannel = 'MOBILE' | 'WEB' | 'ALL';
export type NotificationDelivery = 'PUSH' | 'IN_APP' | 'BOTH';

export interface SendNotificationPayload {
  userId: string;
  type: NotificationType;
  titleI18n: LocalizedText;
  bodyI18n: LocalizedText;
  data?: Record<string, string>;
  /** Which transport layer to use */
  channel: NotificationTargetChannel;
  /** Whether to persist in DB (in-app feed) and/or fire push (FCM/SSE) */
  delivery: NotificationDelivery;
}
