/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { ApiGetCalendarEvents } from '../types';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';


/* -------------------------------------------------------------------------- */
/*                                  Schema                                   */
/* -------------------------------------------------------------------------- */

const getCalendarEventsParamsSchema = z.object({
  year: z.number().int().min(2000).max(2100),
  month: z.number().int().min(1).max(12),
});

export type GetCalendarEventsParams = z.infer<typeof getCalendarEventsParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                  API                                       */
/* -------------------------------------------------------------------------- */
export const getCalendarEvents = (params: GetCalendarEventsParams): Promise<ApiGetCalendarEvents> =>
  apiClient.get('/calendar/events', { params });


/* -------------------------------------------------------------------------- */
/*                                   Query Options                            */
/* -------------------------------------------------------------------------- */
export const getCalendarEventsQueryOptions = (params: GetCalendarEventsParams) => {
  const normalized = getCalendarEventsParamsSchema.parse(params);
  return queryOptions({
    queryKey: [queryKeys.calendar.getCalendarEvents.key, normalized],
    queryFn: () => getCalendarEvents(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                     type                                   */
/* -------------------------------------------------------------------------- */

type UseGetCalendarEventsOptions = {
  params: GetCalendarEventsParams;
  queryConfig?: QueryConfig<typeof getCalendarEventsQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetCalendarEvents = ({ params, queryConfig }: UseGetCalendarEventsOptions) =>
  useQuery({ ...getCalendarEventsQueryOptions(params), ...queryConfig });
