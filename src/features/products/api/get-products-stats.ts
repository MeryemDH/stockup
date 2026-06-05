/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ProductsStatsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getProductsStats = (): Promise<ProductsStatsResponse> =>
  apiClient.get('/products/dashboard/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getProductsStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.products.stats.key],
    queryFn: getProductsStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetProductsStatsOptions = {
  queryConfig?: QueryConfig<typeof getProductsStatsQueryOptions>;
};

export const useGetProductsStats = ({ queryConfig }: UseGetProductsStatsOptions = {}) =>
  useQuery({ ...getProductsStatsQueryOptions(), ...queryConfig });
