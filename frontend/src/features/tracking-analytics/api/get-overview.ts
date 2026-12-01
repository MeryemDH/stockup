/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetOverview } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getOverviewQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(15),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetOverviewQueryParamsInput = z.infer<typeof getOverviewQueryParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getOverview = (params: GetOverviewQueryParamsInput): Promise<ApiGetOverview> =>
  apiClient.get('/analytics/overview', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getOverviewQueryOptions = ({ queryParamsInput = {} }: { queryParamsInput?: Partial<GetOverviewQueryParamsInput> }) => {
  const normalized = getOverviewQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.overview.key, normalized],
    queryFn: () => getOverview(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetOverviewOptions = {
  queryParamsInput?: Partial<GetOverviewQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOverviewQueryOptions>;
};

export const useGetOverview = ({ queryParamsInput, queryConfig }: UseGetOverviewOptions = {}) =>
  useQuery({ ...getOverviewQueryOptions({ queryParamsInput }), ...queryConfig });
