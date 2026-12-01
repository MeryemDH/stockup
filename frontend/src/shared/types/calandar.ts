import type { CustomNotificationStatus, DiscountStatus, OrderStatus } from './enum';

export type EventType = 'DELIVERY' | 'PROMOTION' | 'NOTIFICATION';
export type EventStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type CalendarViewType = 'month' | 'week' | 'day';

export interface CalendarEventMetadata {
  orderId?: string;
  orderStatus?: OrderStatus;
  notificationStatus?: CustomNotificationStatus;
  discountStatus?: DiscountStatus;
  customerUsername?: string;
  shopName?: string;
  mapsUrl?: string;
  promoName?: string;
  promoCode?: string;
  discountValue?: number;
  discountPercent?: number;
  productCount?: number;
  promoEndDate?: string;
  productName?: string;
  productId?: string;
  targetStock?: number;
  currentStock?: number;
  categoryName?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: EventType;
  status: EventStatus;
  startDate: string;
  endDate?: string;
  allDay?: boolean;
  description?: string;
  color?: string;
  metadata?: CalendarEventMetadata;
}
