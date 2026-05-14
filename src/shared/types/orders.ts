import { OrderStatus } from "./enum";

type Order = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  internalNote?: string | null;
  totalOriginal: number;
  totalDiscount: number;
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
  items?: OrderItem[];
};

type OrderItem = {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  unitPriceAfterDiscount: number;
  discountAmountPerUnit: number;
  subtotalOriginal: number;
  subtotalAfterDiscount: number;
  createdAt: Date;
};

export type { Order, OrderItem };