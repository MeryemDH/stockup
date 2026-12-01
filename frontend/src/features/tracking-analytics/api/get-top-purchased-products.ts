/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetTopPurchasedProducts } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getTopPurchasedProductsQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(10),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetTopPurchasedProductsQueryParamsInput = z.infer<
  typeof getTopPurchasedProductsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getTopPurchasedProducts = (
  params: GetTopPurchasedProductsQueryParamsInput
): Promise<ApiGetTopPurchasedProducts> =>
  apiClient.get('/analytics/top-purchased-products', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetTopPurchasedProductsQueryOptionsParams = {
  queryParamsInput?: Partial<GetTopPurchasedProductsQueryParamsInput>;
};

export const getTopPurchasedProductsQueryOptions = ({
  queryParamsInput = {},
}: GetTopPurchasedProductsQueryOptionsParams) => {
  const normalized = getTopPurchasedProductsQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.topPurchasedProducts.key, normalized],
    queryFn: () => getTopPurchasedProducts(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetTopPurchasedProductsOptions = {
  queryParamsInput?: Partial<GetTopPurchasedProductsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getTopPurchasedProductsQueryOptions>;
};

export const useGetTopPurchasedProducts = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopPurchasedProductsOptions = {}) =>
  useQuery({ ...getTopPurchasedProductsQueryOptions({ queryParamsInput }), ...queryConfig });
