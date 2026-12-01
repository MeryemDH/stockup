/* -------------------------------------------------------------------------- */
/*                        Notification Events                                */
/* -------------------------------------------------------------------------- */

export const NOTIFICATION_EVENTS = {
  ORDER_PLACED: 'notification.order_placed',
  ORDER_STATUS_CHANGED: 'notification.order_status_changed',
  NEW_ORDER: 'notification.new_order',
  LOW_STOCK: 'notification.low_stock',
  OUT_OF_STOCK: 'notification.out_of_stock',
  PROMOTION: 'notification.promotion',
  NEW_PRODUCTS: 'notification.new_products',
} as const;
