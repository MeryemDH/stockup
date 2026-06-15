/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { CategorySalesResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

const now = new Date();

export const getCategorySalesQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetCategorySalesQueryParamsInput = z.infer<
  typeof getCategorySalesQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getCategorySales = (
  params: GetCategorySalesQueryParamsInput
): Promise<CategorySalesResponse> =>
  apiClient.get('/dashboard/overview/category-sales', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetCategorySalesQueryOptionsParams = {
  queryParamsInput?: Partial<GetCategorySalesQueryParamsInput>;
};

type UseGetCategorySalesOptions = {
  queryParamsInput?: Partial<GetCategorySalesQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCategorySalesQueryOptions>;
};

export const getCategorySalesQueryOptions = ({
  queryParamsInput = {},
}: GetCategorySalesQueryOptionsParams) => {
  const normalized = getCategorySalesQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.dashboard.categorySales.key, normalized],
    queryFn: () => getCategorySales(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetCategorySales = ({
  queryParamsInput,
  queryConfig,
}: UseGetCategorySalesOptions = {}) =>
  useQuery({
    ...getCategorySalesQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
