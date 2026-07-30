/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetGenerating } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getGeneratingReports = (): Promise<ApiGetGenerating> =>
  apiClient.get('/reports/generating');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getGeneratingReportsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.reports.getGenerating.key],
    queryFn: () => getGeneratingReports(),
    refetchInterval: 5000,
    staleTime: 0,
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetGeneratingReportsOptions = {
  queryConfig?: QueryConfig<typeof getGeneratingReportsQueryOptions>;
};

export const useGetGeneratingReports = ({
  queryConfig,
}: UseGetGeneratingReportsOptions = {}) =>
  useQuery({
    ...getGeneratingReportsQueryOptions(),
    ...queryConfig,
  });
