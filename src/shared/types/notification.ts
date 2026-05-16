export interface Notification {
  id: string;
  type:
    | 'ORDER_NEW'
    | 'ORDER_CANCELLED'
    | 'STOCK_LOW'
    | 'REPORT_READY'
    | 'USER_BLOCKED';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  metadata?: {
    orderId?: string;
    productId?: string;
    reportId?: string;
    userId?: string;
  };
}
