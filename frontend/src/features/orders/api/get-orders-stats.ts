/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { OrdersStatsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getOrdersStats = (): Promise<OrdersStatsResponse> =>
  apiClient.get('/orders/dashboard/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getOrdersStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.orders.stats.key],
    queryFn: getOrdersStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetOrdersStatsOptions = {
  queryConfig?: QueryConfig<typeof getOrdersStatsQueryOptions>;
};

export const useGetOrdersStats = ({ queryConfig }: UseGetOrdersStatsOptions = {}) =>
  useQuery({ ...getOrdersStatsQueryOptions(), ...queryConfig });
