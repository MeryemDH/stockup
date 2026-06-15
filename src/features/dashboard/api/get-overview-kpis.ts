/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OverviewKpiResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */


export const getOverviewKpisQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(new Date().getMonth() + 1),
  year: numberQuerypParamSchema.default(new Date().getFullYear()),
});


export type GetOverviewKpisQueryParamsInput = z.infer<typeof getOverviewKpisQueryParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOverviewKpis = (
  params: GetOverviewKpisQueryParamsInput
): Promise<OverviewKpiResponse> =>
  apiClient.get('/dashboard/overview/kpis', { params });

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type GetOverviewKpisQueryOptionsParams = {
  queryParamsInput?: Partial<GetOverviewKpisQueryParamsInput>;
};

type UseGetOverviewKpisOptions = {
  queryParamsInput?: Partial<GetOverviewKpisQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOverviewKpisQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getOverviewKpisQueryOptions = ({
  queryParamsInput = {},
}: GetOverviewKpisQueryOptionsParams) => {
  const normalized = getOverviewKpisQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.dashboard.overviewKpis.key, normalized],
    queryFn: () => getOverviewKpis(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetOverviewKpis = ({
  queryParamsInput,
  queryConfig,
}: UseGetOverviewKpisOptions = {}) =>
  useQuery({
    ...getOverviewKpisQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
