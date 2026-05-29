import { Order, OrderItem } from '@shared/types/orders';
import { PaginateResponse } from '@shared/types/pagination';
import { localizedText } from '@shared/types/translation';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */



type OrderNode = Pick<
  Order,
  'id' | 'orderNumber' | 'status' | 'internalNote' | 'totalAmount' | 'createdAt'
> & {
  itemCount: number;
  username: string;
};

type OrderDetail = Pick<
  Order,
  'id' | 'orderNumber' | 'status' | 'internalNote' | 'createdAt' | 'updatedAt'
> & {
  items: OrderItemNode[];
  summary: OrderSummary;
  customer: OrderCustomer;
};

/* -------------------------------------------------------------------------- */
/*                               Detail Types                                 */
/* -------------------------------------------------------------------------- */

type OrderItemProduct = {
  id: string;
  displayProductName: localizedText;
  images: string[];
};

type OrderItemNode = OrderItem & {
  product: OrderItemProduct;
};

type OrderSummary = {
  totalOriginal: number;
  totalDiscount: number;
  totalAmount: number;
  itemCount: number;
};

type OrderCustomer = {
  id: string;
  username: string;
  phoneNumber: string;
  isVerified: boolean;
  userImageUrl: string;
  shopName: string | null;
  address: string | null;
  mapsUrl: string | null;
  city: string | null;
  postalCode: string | null;
};

/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetOrders = PaginateResponse<OrderNode>;

type ApiGetOrderById = {
  data: OrderDetail;
};

export type {
  OrderNode,
  ApiGetOrders,
  OrderItemNode,
  OrderItemProduct,
  OrderSummary,
  OrderCustomer,
  OrderDetail,
  ApiGetOrderById
};
