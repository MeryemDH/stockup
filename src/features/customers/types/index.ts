// Types
import { PaginateResponse } from '@shared/types/pagination';
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type CustomerNode = User;
/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetCustomerNode = PaginateResponse<CustomerNode>;
type ApiGetCustomerById = { data: CustomerNode };
type ApiUpdateCustomer = ApiGetCustomerById;


export type { CustomerNode, ApiGetCustomerNode, ApiGetCustomerById, ApiUpdateCustomer };
