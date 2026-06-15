/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { RevenueChartResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

const now = new Date();

export const getRevenueChartQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetRevenueChartQueryParamsInput = z.infer<
  typeof getRevenueChartQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getRevenueChart = (
  params: GetRevenueChartQueryParamsInput,
): Promise<RevenueChartResponse> =>
  apiClient.get('/dashboard/overview/revenue-chart', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetRevenueChartQueryOptionsParams = {
  queryParamsInput?: Partial<GetRevenueChartQueryParamsInput>;
};

type UseGetRevenueChartOptions = {
  queryParamsInput?: Partial<GetRevenueChartQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getRevenueChartQueryOptions>;
};

export const getRevenueChartQueryOptions = ({
  queryParamsInput = {},
}: GetRevenueChartQueryOptionsParams) => {
  const normalized = getRevenueChartQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.dashboard.revenueChart.key, normalized],
    queryFn: () => getRevenueChart(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetRevenueChart = ({
  queryParamsInput,
  queryConfig,
}: UseGetRevenueChartOptions = {}) =>
  useQuery({
    ...getRevenueChartQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
