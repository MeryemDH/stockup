/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { ApiGetProducts } from '../types';
import type { QueryConfig } from '@lib/react-query';
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { StockStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const getProductsQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10),
  stockStatus: z
    .enum([
      StockStatus.IN_STOCK,
      StockStatus.OUT_OF_STOCK,
      StockStatus.LOW_STOCK
    ])
    .optional(),
  category: z.string().optional(),
  search: z.string().optional(),
  name: z.string().optional(),
  isActive: z
    .union([
      z.boolean(),
      z.enum(['true', 'false']).transform((v) => v === 'true')
    ])
    .optional()
});

/* ------------------------------------------------------------------------------------- */
/*                                     Types                                            */
/* ----------------------------------------------------------------------------------- */

export type GetProductsQueryParamsInput = z.infer<
  typeof getProductsQueryParamsSchema
>;


/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const getProducts = (
  params: GetProductsQueryParamsInput
): Promise<ApiGetProducts> => {
  return apiClient.get('/products/dashboard', { params });
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */
type GetProductsQueryOptionsParams = {
  queryParamsInput?: Partial<GetProductsQueryParamsInput>;
};

type UseGetProductsOptions = {
  queryParamsInput?: Partial<GetProductsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getProductsQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const getProductsQueryOptions = ({
  queryParamsInput = {}
}: GetProductsQueryOptionsParams) => {
  const normalized = getProductsQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.products.getProducts.key, normalized],
    queryFn: () => getProducts(normalized)
  });
};

export const useGetProducts = ({
  queryParamsInput,
  queryConfig
}: UseGetProductsOptions = {}) =>
  useQuery({
    ...getProductsQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
