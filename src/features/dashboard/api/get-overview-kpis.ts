/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OverviewKpiResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOverviewKpisQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetOverviewKpisQueryParamsInput = z.infer<typeof getOverviewKpisQueryParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOverviewKpis = (
  params: GetOverviewKpisQueryParamsInput
): Promise<OverviewKpiResponse> =>
  apiClient.get('/dashboard/overview/kpis', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetOverviewKpisQueryOptionsParams = {
  queryParamsInput?: Partial<GetOverviewKpisQueryParamsInput>;
};

type UseGetOverviewKpisOptions = {
  queryParamsInput?: Partial<GetOverviewKpisQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOverviewKpisQueryOptions>;
};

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
