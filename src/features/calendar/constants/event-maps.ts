/* -------------------------------------------------------------------------- */
/*                                    Dependencies                            */
/* -------------------------------------------------------------------------- */
import {
  CustomNotificationStatus,
  DiscountStatus,
  OrderStatus
} from '@shared/types/enum';
import type { EventStatus } from '@shared/types/calandar';

/* -------------------------------------------------------------------------- */
/*                                  Event-Status Maps                                   */
/* -------------------------------------------------------------------------- */
const ORDER_STATUS_MAP: Record<OrderStatus, EventStatus> = {
  [OrderStatus.PENDING]: 'PLANNED',
  [OrderStatus.CONFIRMED]: 'PLANNED',
  [OrderStatus.SHIPPED]: 'IN_PROGRESS',
  [OrderStatus.DELIVERED]: 'COMPLETED',
  [OrderStatus.CANCELLED]: 'CANCELLED',
  [OrderStatus.REFUNDED]: 'CANCELLED'
};

const ORDER_COLOR: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: '#D97706',
  [OrderStatus.CONFIRMED]: '#3B82F6',
  [OrderStatus.SHIPPED]: '#7C3AED',
  [OrderStatus.DELIVERED]: '#16A34A',
  [OrderStatus.CANCELLED]: '#DC2626',
  [OrderStatus.REFUNDED]: '#6B7280'
};

const DISCOUNT_STATUS_MAP: Record<DiscountStatus, EventStatus> = {
  [DiscountStatus.SCHEDULED]: 'PLANNED',
  [DiscountStatus.ACTIVE]: 'IN_PROGRESS',
  [DiscountStatus.EXPIRED]: 'COMPLETED'
};

const NOTIFICATION_STATUS_MAP: Record<CustomNotificationStatus, EventStatus> = {
  [CustomNotificationStatus.SCHEDULED]: 'PLANNED',
  [CustomNotificationStatus.SENT]: 'COMPLETED',
  [CustomNotificationStatus.FAILED]: 'CANCELLED'
};

const NOTIFICATION_COLOR: Record<CustomNotificationStatus, string> = {
  [CustomNotificationStatus.SCHEDULED]: '#06B6D4',
  [CustomNotificationStatus.SENT]: '#0d9488',
  [CustomNotificationStatus.FAILED]: '#ef4444'
};

export {
  ORDER_STATUS_MAP,
  ORDER_COLOR,
  DISCOUNT_STATUS_MAP,
  NOTIFICATION_STATUS_MAP,
  NOTIFICATION_COLOR
};
