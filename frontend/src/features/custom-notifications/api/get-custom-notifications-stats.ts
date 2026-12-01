/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { CustomNotificationsStatsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getCustomNotificationsStats = (): Promise<CustomNotificationsStatsResponse> =>
  apiClient.get('/custom-notifications/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getCustomNotificationsStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.customNotifications.stats.key],
    queryFn: getCustomNotificationsStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetCustomNotificationsStatsOptions = {
  queryConfig?: QueryConfig<typeof getCustomNotificationsStatsQueryOptions>;
};

export const useGetCustomNotificationsStats = ({ queryConfig }: UseGetCustomNotificationsStatsOptions = {}) =>
  useQuery({ ...getCustomNotificationsStatsQueryOptions(), ...queryConfig });
