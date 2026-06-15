/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useInfiniteQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import type { DeadStockCursorResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getDeadStock = (cursor?: string): Promise<DeadStockCursorResponse> =>
  apiClient.get('/dashboard/products/dead-stock', {
    params: { limit: 4, ...(cursor && { cursor }) },
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetDeadStock = () =>
  useInfiniteQuery({
    queryKey: [queryKeys.dashboard.deadStock.key],
    queryFn: ({ pageParam }) => getDeadStock(pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) =>
      last.data.pageInfo.hasNextPage ? (last.data.pageInfo.nextCursor ?? undefined) : undefined,
  });
