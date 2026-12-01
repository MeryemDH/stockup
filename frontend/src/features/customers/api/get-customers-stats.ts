/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { CustomersStatsResponse } from '../types';
/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getCustomersStats = (): Promise<CustomersStatsResponse> =>
  apiClient.get('/customers/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getCustomersStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.customers.stats.key],
    queryFn: getCustomersStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetCustomersStatsOptions = {
  queryConfig?: QueryConfig<typeof getCustomersStatsQueryOptions>;
};

export const useGetCustomersStats = ({ queryConfig }: UseGetCustomersStatsOptions = {}) =>
  useQuery({ ...getCustomersStatsQueryOptions(), ...queryConfig });
