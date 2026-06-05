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
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type CustomersStats = {
  total: number;
  active: number;
  verified: number;
  pendingLegal: number;
};

/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetCustomerNode = PaginateResponse<CustomerNode>;
type ApiGetCustomerById = { data: CustomerNode };
type ApiUpdateCustomer = ApiGetCustomerById;
type ApiGetCustomerOrders = PaginateResponse<CustomerOrderSummaryNode>;

type CustomersStatsResponse = { data: CustomersStats };

export type {
  CustomerNode,
  CustomerOrderSummaryNode,
  ApiGetCustomerNode,
  ApiGetCustomerById,
  ApiUpdateCustomer,
  ApiGetCustomerOrders,
  CustomersStatsResponse
};
