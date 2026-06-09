/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { DiscountsStatsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getDiscountsStats = (): Promise<DiscountsStatsResponse> =>
  apiClient.get('/discount/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getDiscountsStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.discounts.stats.key],
    queryFn: getDiscountsStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetDiscountsStatsOptions = {
  queryConfig?: QueryConfig<typeof getDiscountsStatsQueryOptions>;
};

export const useGetDiscountsStats = ({ queryConfig }: UseGetDiscountsStatsOptions = {}) =>
  useQuery({ ...getDiscountsStatsQueryOptions(), ...queryConfig });
