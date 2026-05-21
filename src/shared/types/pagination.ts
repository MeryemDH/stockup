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

type CursorPageInfo = {
  nextCursor: string | null;
  hasNextPage: boolean;
};

type CursorPaginateResponse<T> = {
  data: {
    pageInfo: CursorPageInfo;
    nodes: T[];
  };
};

export type { PageInfo, PaginateResponse, CursorPageInfo, CursorPaginateResponse };
