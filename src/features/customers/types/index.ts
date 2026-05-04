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

export type { CustomerNode, ApiGetCustomerNode, ApiGetCustomerById };
