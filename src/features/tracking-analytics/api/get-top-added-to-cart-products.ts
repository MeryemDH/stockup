/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetTopAddedToCartProducts } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getTopAddedToCartProductsQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(10),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetTopAddedToCartProductsQueryParamsInput = z.infer<
  typeof getTopAddedToCartProductsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getTopAddedToCartProducts = (
  params: GetTopAddedToCartProductsQueryParamsInput
): Promise<ApiGetTopAddedToCartProducts> =>
  apiClient.get('/analytics/top-added-to-cart-products', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetTopAddedToCartProductsQueryOptionsParams = {
  queryParamsInput?: Partial<GetTopAddedToCartProductsQueryParamsInput>;
};

export const getTopAddedToCartProductsQueryOptions = ({
  queryParamsInput = {},
}: GetTopAddedToCartProductsQueryOptionsParams) => {
  const normalized = getTopAddedToCartProductsQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.topAddedToCartProducts.key, normalized],
    queryFn: () => getTopAddedToCartProducts(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetTopAddedToCartProductsOptions = {
  queryParamsInput?: Partial<GetTopAddedToCartProductsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getTopAddedToCartProductsQueryOptions>;
};

export const useGetTopAddedToCartProducts = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopAddedToCartProductsOptions = {}) =>
  useQuery({
    ...getTopAddedToCartProductsQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
