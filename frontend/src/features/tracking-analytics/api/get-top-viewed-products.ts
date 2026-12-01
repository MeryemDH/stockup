/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetTopViewedProducts } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getTopViewedProductsQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(10),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetTopViewedProductsQueryParamsInput = z.infer<
  typeof getTopViewedProductsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getTopViewedProducts = (
  params: GetTopViewedProductsQueryParamsInput
): Promise<ApiGetTopViewedProducts> =>
  apiClient.get('/analytics/top-viewed-products', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetTopViewedProductsQueryOptionsParams = {
  queryParamsInput?: Partial<GetTopViewedProductsQueryParamsInput>;
};

export const getTopViewedProductsQueryOptions = ({
  queryParamsInput = {},
}: GetTopViewedProductsQueryOptionsParams) => {
  const normalized = getTopViewedProductsQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.topViewedProducts.key, normalized],
    queryFn: () => getTopViewedProducts(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetTopViewedProductsOptions = {
  queryParamsInput?: Partial<GetTopViewedProductsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getTopViewedProductsQueryOptions>;
};

export const useGetTopViewedProducts = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopViewedProductsOptions = {}) =>
  useQuery({ ...getTopViewedProductsQueryOptions({ queryParamsInput }), ...queryConfig });
