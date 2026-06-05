/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { InternalUsersStatsResponse } from '../types';
/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getInternalUsersStats = (): Promise<InternalUsersStatsResponse> =>
  apiClient.get('/internal-users/stats');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */
export const getInternalUsersStatsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.internalUsers.stats.key],
    queryFn: getInternalUsersStats,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */
type UseGetInternalUsersStatsOptions = {
  queryConfig?: QueryConfig<typeof getInternalUsersStatsQueryOptions>;
};

export const useGetInternalUsersStats = ({ queryConfig }: UseGetInternalUsersStatsOptions = {}) =>
  useQuery({ ...getInternalUsersStatsQueryOptions(), ...queryConfig });
