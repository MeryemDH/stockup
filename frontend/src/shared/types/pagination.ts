/* ---------------------------------------------------------------------------*/
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type PageInfo = {
  currentPage: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

type PaginateResponse<T> = {
  data: {
    pageInfo: PageInfo;
    nodes: T[];
  };
};

export type { PageInfo, PaginateResponse };
