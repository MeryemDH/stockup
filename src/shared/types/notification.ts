
export type NotificationType =
  | 'NEW_ORDER'
  | 'LOW_STOCK'
  | 'OUT_OF_STOCK'
  | 'ORDER_PLACED'
  | 'ORDER_STATUS_CHANGED'
  | 'PROMOTION';

export type Notification = {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  data: Record<string, unknown> | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
};

