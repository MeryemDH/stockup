/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useInfiniteQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import type { PopularProductsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getPopularProductsParamsSchema = z.object({
  cursor: z.string().optional(),
  limit: z.number().int().positive().default(6),
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetPopularProductsParams = z.infer<typeof getPopularProductsParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getPopularProducts = (
  params: GetPopularProductsParams,
): Promise<PopularProductsResponse> =>
  apiClient.get('/dashboard/products/popular', {
    params: { limit: params.limit, ...(params.cursor && { cursor: params.cursor }) },
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetPopularProducts = () =>
  useInfiniteQuery({
    queryKey: [queryKeys.dashboard.popularProducts.key],
    queryFn: ({ pageParam }) => {
      const parsed = getPopularProductsParamsSchema.parse({
        cursor: pageParam,
        limit: 6,
      });
      return getPopularProducts(parsed);
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) =>
      last.data.pageInfo.hasNextPage ? (last.data.pageInfo.nextCursor ?? undefined) : undefined,
  });
