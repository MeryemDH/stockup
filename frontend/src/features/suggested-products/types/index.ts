import { PaginateResponse } from '@shared/types/pagination';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type SuggestedProductCustomer = {
  id: string;
  username: string;
  shopName: string | null;
  phoneNumber: string | null;
};

type SuggestedProductNode = {
  id: string;
  brand: string;
  description: string;
  createdAt: string;
  customer: SuggestedProductCustomer;
};

/* -------------------------------------------------------------------------- */
/*                                 Api Types                                  */
/* -------------------------------------------------------------------------- */

type ApiGetSuggestedProducts = PaginateResponse<SuggestedProductNode>;

export type { SuggestedProductNode, SuggestedProductCustomer, ApiGetSuggestedProducts };
