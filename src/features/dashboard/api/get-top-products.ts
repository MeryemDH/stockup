/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import type { TopProductsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getTopProducts = (params: {
  month: number;
  year: number;
}): Promise<TopProductsResponse> =>
  apiClient.get('/dashboard/products/top', { params });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetTopProducts = (params: { month: number; year: number }) =>
  useQuery({
    queryKey: [queryKeys.dashboard.topProducts.key, params],
    queryFn: () => getTopProducts(params),
  });
