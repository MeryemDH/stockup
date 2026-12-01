/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { OrderStatus } from 'src/utils/enums';
import { NotificationType } from 'src/utils/enums';

/* ************************************************************************** */
/*                                Types                                       */
/* ************************************************************************** */
type LocalizedText = { fr: string; en?: string; ar: string };

type NotificationTargetChannel = 'MOBILE' | 'WEB' | 'ALL';
type NotificationDelivery = 'PUSH' | 'IN_APP' | 'BOTH';

type SendNotificationPayload = {
  userId: string;
  type: NotificationType;
  titleI18n: LocalizedText;
  bodyI18n: LocalizedText;
  data?: Record<string, string>;
  /** Which transport layer to use */
  channel: NotificationTargetChannel;
  /** Whether to persist in DB (in-app feed) and/or fire push (FCM/SSE) */
  delivery: NotificationDelivery;
};

type RawNotification = {
  id: string;
  type: NotificationType;
  titleI18n: LocalizedText;
  bodyI18n: LocalizedText;
  data: Record<string, unknown> | null;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
};

type OrderPlacedEvent = {
  userId: string;
  orderNumber: string;
  totalAmount: number;
};

type OrderStatusChangedEvent = {
  userId: string;
  orderNumber: string;
  newStatus: OrderStatus;
};

type NewOrderEvent = {
  customerId: string;
  orderNumber: string;
  totalAmount: number;
};

type LowStockEvent = { productId: string; stock: number };
type OutOfStockEvent = { productId: string };

type PromotionEvent = {
  discountId: string;
  discountName: string;
  discountValue: number;
  discountType: 'PERCENTAGE' | 'AMOUNT';
};

type NewProductsEvent = {
  productId: string;
};

export type {
  LocalizedText,
  SendNotificationPayload,
  OrderPlacedEvent,
  OrderStatusChangedEvent,
  NewOrderEvent,
  LowStockEvent,
  OutOfStockEvent,
  PromotionEvent,
  NewProductsEvent,
  RawNotification,
};
