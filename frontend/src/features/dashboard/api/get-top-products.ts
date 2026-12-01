/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import type { MonthYearProps, TopProductsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getTopProducts = (params: MonthYearProps): Promise<TopProductsResponse> =>
  apiClient.get('/dashboard/products/top', { params });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetTopProducts = (params: MonthYearProps) =>
  useQuery({
    queryKey: [queryKeys.dashboard.topProducts.key, params],
    queryFn: () => getTopProducts(params),
  });
