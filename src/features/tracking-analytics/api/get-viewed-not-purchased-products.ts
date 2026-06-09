/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetViewedNotPurchasedProducts } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getViewedNotPurchasedProductsQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(10),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetViewedNotPurchasedProductsQueryParamsInput = z.infer<
  typeof getViewedNotPurchasedProductsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getViewedNotPurchasedProducts = (
  params: GetViewedNotPurchasedProductsQueryParamsInput
): Promise<ApiGetViewedNotPurchasedProducts> =>
  apiClient.get('/analytics/viewed-not-purchased-products', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetViewedNotPurchasedProductsQueryOptionsParams = {
  queryParamsInput?: Partial<GetViewedNotPurchasedProductsQueryParamsInput>;
};

export const getViewedNotPurchasedProductsQueryOptions = ({
  queryParamsInput = {},
}: GetViewedNotPurchasedProductsQueryOptionsParams) => {
  const normalized = getViewedNotPurchasedProductsQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.viewedNotPurchasedProducts.key, normalized],
    queryFn: () => getViewedNotPurchasedProducts(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetViewedNotPurchasedProductsOptions = {
  queryParamsInput?: Partial<GetViewedNotPurchasedProductsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getViewedNotPurchasedProductsQueryOptions>;
};

export const useGetViewedNotPurchasedProducts = ({
  queryParamsInput,
  queryConfig,
}: UseGetViewedNotPurchasedProductsOptions = {}) =>
  useQuery({
    ...getViewedNotPurchasedProductsQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
