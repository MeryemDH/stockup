/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetAnalyticsSummary } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getAnalyticsSummary = (params?: { date?: string }): Promise<ApiGetAnalyticsSummary> =>
  apiClient.get('/analytics/summary', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getAnalyticsSummaryQueryOptions = ({ date }: { date?: string } = {}) =>
  queryOptions({
    queryKey: [queryKeys.analytics.summary.key, { date }],
    queryFn: () => getAnalyticsSummary({ date }),
  });

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetAnalyticsSummaryOptions = {
  date?: string;
  queryConfig?: QueryConfig<typeof getAnalyticsSummaryQueryOptions>;
};

export const useGetAnalyticsSummary = ({ date, queryConfig }: UseGetAnalyticsSummaryOptions = {}) =>
  useQuery({ ...getAnalyticsSummaryQueryOptions({ date }), ...queryConfig });
