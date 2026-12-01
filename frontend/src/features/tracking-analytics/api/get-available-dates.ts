/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetAvailableDates } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getAvailableDates = (): Promise<ApiGetAvailableDates> =>
  apiClient.get('/analytics/available-dates');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getAvailableDatesQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.analytics.availableDates.key],
    queryFn: getAvailableDates,
    staleTime: 5 * 60 * 1000,
  });

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetAvailableDatesOptions = {
  queryConfig?: QueryConfig<typeof getAvailableDatesQueryOptions>;
};

export const useGetAvailableDates = ({ queryConfig }: UseGetAvailableDatesOptions = {}) =>
  useQuery({ ...getAvailableDatesQueryOptions(), ...queryConfig });
