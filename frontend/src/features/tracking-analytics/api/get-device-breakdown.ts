/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetDeviceBreakdown } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getDeviceBreakdown = (params?: { date?: string }): Promise<ApiGetDeviceBreakdown> =>
  apiClient.get('/analytics/device-breakdown', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getDeviceBreakdownQueryOptions = ({ date }: { date?: string } = {}) =>
  queryOptions({
    queryKey: [queryKeys.analytics.deviceBreakdown.key, { date }],
    queryFn: () => getDeviceBreakdown({ date }),
  });

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetDeviceBreakdownOptions = {
  date?: string;
  queryConfig?: QueryConfig<typeof getDeviceBreakdownQueryOptions>;
};

export const useGetDeviceBreakdown = ({ date, queryConfig }: UseGetDeviceBreakdownOptions = {}) =>
  useQuery({ ...getDeviceBreakdownQueryOptions({ date }), ...queryConfig });
