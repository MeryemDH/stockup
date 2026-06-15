/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { StockRotationResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

const now = new Date();

export const getStockRotationQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetStockRotationQueryParamsInput = z.infer<
  typeof getStockRotationQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getStockRotation = (
  params: GetStockRotationQueryParamsInput,
): Promise<StockRotationResponse> =>
  apiClient.get('/dashboard/products/stock-rotation', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetStockRotationQueryOptionsParams = {
  queryParamsInput?: Partial<GetStockRotationQueryParamsInput>;
};

type UseGetStockRotationOptions = {
  queryParamsInput?: Partial<GetStockRotationQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getStockRotationQueryOptions>;
};

export const getStockRotationQueryOptions = ({
  queryParamsInput = {},
}: GetStockRotationQueryOptionsParams) => {
  const normalized = getStockRotationQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.dashboard.stockRotation.key, normalized],
    queryFn: () => getStockRotation(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetStockRotation = ({
  queryParamsInput,
  queryConfig,
}: UseGetStockRotationOptions = {}) =>
  useQuery({
    ...getStockRotationQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
