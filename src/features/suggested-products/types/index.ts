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
<<<<<<< HEAD
  createdAt: string;
=======
  isRead: boolean;
  readAt: string | null;
  isDone: boolean;
  doneAt: string | null;
  createdAt: string;
  updatedAt: string;
>>>>>>> main
  customer: SuggestedProductCustomer;
};

/* -------------------------------------------------------------------------- */
/*                                 Api Types                                  */
/* -------------------------------------------------------------------------- */

type ApiGetSuggestedProducts = PaginateResponse<SuggestedProductNode>;

export type { SuggestedProductNode, SuggestedProductCustomer, ApiGetSuggestedProducts };
