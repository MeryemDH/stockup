/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ProductKpisResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

const now = new Date();

export const getProductKpisQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetProductKpisQueryParamsInput = z.infer<
  typeof getProductKpisQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getProductKpis = (
  params: GetProductKpisQueryParamsInput,
): Promise<ProductKpisResponse> =>
  apiClient.get('/dashboard/products/kpis', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetProductKpisQueryOptionsParams = {
  queryParamsInput?: Partial<GetProductKpisQueryParamsInput>;
};

type UseGetProductKpisOptions = {
  queryParamsInput?: Partial<GetProductKpisQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getProductKpisQueryOptions>;
};

export const getProductKpisQueryOptions = ({
  queryParamsInput = {},
}: GetProductKpisQueryOptionsParams) => {
  const normalized = getProductKpisQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.dashboard.productKpis.key, normalized],
    queryFn: () => getProductKpis(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetProductKpis = ({
  queryParamsInput,
  queryConfig,
}: UseGetProductKpisOptions = {}) =>
  useQuery({
    ...getProductKpisQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
