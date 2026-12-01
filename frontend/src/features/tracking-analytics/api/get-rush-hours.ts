/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetRushHours } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getRushHours = (params?: { date?: string }): Promise<ApiGetRushHours> =>
  apiClient.get('/analytics/rush-hours', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getRushHoursQueryOptions = ({ date }: { date?: string } = {}) =>
  queryOptions({
    queryKey: [queryKeys.analytics.rushHours.key, { date }],
    queryFn: () => getRushHours({ date }),
  });

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetRushHoursOptions = {
  date?: string;
  queryConfig?: QueryConfig<typeof getRushHoursQueryOptions>;
};

export const useGetRushHours = ({ date, queryConfig }: UseGetRushHoursOptions = {}) =>
  useQuery({ ...getRushHoursQueryOptions({ date }), ...queryConfig });
