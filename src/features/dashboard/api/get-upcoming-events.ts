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

export const getUpcomingEvents = (
  month?: number,
  year?: number,
): Promise<UpcomingEventsResponse> =>
  apiClient.get('/dashboard/overview/upcoming-events', {
    params: month ? { month, year } : undefined,
  });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type UseGetUpcomingEventsOptions = {
  month?: number;
  year?: number;
  queryConfig?: QueryConfig<typeof getUpcomingEventsQueryOptions>;
};

export const getUpcomingEventsQueryOptions = (month?: number, year?: number) =>
  queryOptions({
    queryKey: [queryKeys.dashboard.upcomingEvents.key, month, year],
    queryFn: () => getUpcomingEvents(month, year),
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetUpcomingEvents = ({
  month,
  year,
  queryConfig,
}: UseGetUpcomingEventsOptions = {}) =>
  useQuery({ ...getUpcomingEventsQueryOptions(month, year), ...queryConfig });
