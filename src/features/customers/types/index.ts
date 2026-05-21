// Types
import { PaginateResponse } from '@shared/types/pagination';
import { User } from '@shared/types/user';
import { OrderStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type CustomerNode = User & {
  orderCount: number;
};

type CustomerOrderSummaryNode = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
};



/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetCustomerNode = PaginateResponse<CustomerNode>;
type ApiGetCustomerById = { data: CustomerNode };
type ApiUpdateCustomer = ApiGetCustomerById;
type ApiGetCustomerOrders = PaginateResponse<CustomerOrderSummaryNode>;

export type {
  CustomerNode,
  CustomerOrderSummaryNode,
  ApiGetCustomerNode,
  ApiGetCustomerById,
  ApiUpdateCustomer,
  ApiGetCustomerOrders
};
