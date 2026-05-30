import { OrderStatus } from 'src/utils/enums';

export type OrderPlacedEvent = {
  userId: string;
  orderNumber: string;
  totalAmount: number;
};

export type OrderStatusChangedEvent = {
  userId: string;
  orderNumber: string;
  newStatus: OrderStatus;
};

export type NewOrderEvent = {
  customerId: string;
  orderNumber: string;
  totalAmount: number;
};

export type LowStockEvent = { productId: string; stock: number };
export type OutOfStockEvent = { productId: string };

export type PromotionEvent = {
  discountId: string;
  discountName: string;
  discountValue: number;
  discountType: 'PERCENTAGE' | 'AMOUNT';
};

export type NewProductsEvent = {
  productId: string;
};
