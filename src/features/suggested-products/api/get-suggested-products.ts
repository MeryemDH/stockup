import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { ApiGetSuggestedProducts } from '../types';
import { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema, pageQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getSuggestedProductsQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10),
  search: z.string().optional()
});

export type GetSuggestedProductsQueryParamsInput = z.infer<
  typeof getSuggestedProductsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getSuggestedProducts = (
  params: GetSuggestedProductsQueryParamsInput
): Promise<ApiGetSuggestedProducts> =>
  apiClient.get('/suggested-products/dashboard', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetSuggestedProductsQueryOptionsParams = {
  queryParamsInput?: Partial<GetSuggestedProductsQueryParamsInput>;
};

type UseGetSuggestedProductsOptions = {
  queryParamsInput?: Partial<GetSuggestedProductsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getSuggestedProductsQueryOptions>;
};

export const getSuggestedProductsQueryOptions = ({
  queryParamsInput = {}
}: GetSuggestedProductsQueryOptionsParams) => {
  const normalized = getSuggestedProductsQueryParamsSchema.parse(queryParamsInput);
  const key = [queryKeys.suggestedProducts.getSuggestedProducts.key, normalized];
  return queryOptions({
    queryKey: key,
    queryFn: () => getSuggestedProducts(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetSuggestedProducts = ({
  queryParamsInput,
  queryConfig
}: UseGetSuggestedProductsOptions = {}) =>
  useQuery({
    ...getSuggestedProductsQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
