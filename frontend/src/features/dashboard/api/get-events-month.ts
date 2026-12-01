/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { UpcomingEventsResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getMonthEvents = (
  month?: number,
  year?: number,
): Promise<UpcomingEventsResponse> =>
  apiClient.get('/dashboard/overview/upcoming-events', {
    params: month ? { month, year } : undefined,
  });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type UseGetMonthEventsOptions = {
  month?: number;
  year?: number;
  queryConfig?: QueryConfig<typeof getMonthEventsQueryOptions>;
};

export const getMonthEventsQueryOptions = (month?: number, year?: number) =>
  queryOptions({
    queryKey: [queryKeys.dashboard.upcomingEvents.key, month, year],
    queryFn: () => getMonthEvents(month, year),
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetMonthEvents = ({
  month,
  year,
  queryConfig,
}: UseGetMonthEventsOptions = {}) =>
  useQuery({ ...getMonthEventsQueryOptions(month, year), ...queryConfig });
