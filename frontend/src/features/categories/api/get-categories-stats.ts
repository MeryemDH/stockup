/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { CategoriesStatsResponse } from '../types';


/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getCategoriesStats = (): Promise<CategoriesStatsResponse> =>
  apiClient.get('/categories/dashboard/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getCategoriesStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.categories.stats.key],
    queryFn: getCategoriesStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetCategoriesStatsOptions = {
  queryConfig?: QueryConfig<typeof getCategoriesStatsQueryOptions>;
};

export const useGetCategoriesStats = ({ queryConfig }: UseGetCategoriesStatsOptions = {}) =>
  useQuery({ ...getCategoriesStatsQueryOptions(), ...queryConfig });
