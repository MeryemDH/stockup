/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersByRegionResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOrdersByRegionQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetOrdersByRegionQueryParamsInput = z.infer<
  typeof getOrdersByRegionQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOrdersByRegion = (
  params: GetOrdersByRegionQueryParamsInput,
): Promise<OrdersByRegionResponse> =>
  apiClient.get('/dashboard/orders/by-region', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetOrdersByRegionQueryOptionsParams = {
  queryParamsInput?: Partial<GetOrdersByRegionQueryParamsInput>;
};

type UseGetOrdersByRegionOptions = {
  queryParamsInput?: Partial<GetOrdersByRegionQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOrdersByRegionQueryOptions>;
};

export const getOrdersByRegionQueryOptions = ({
  queryParamsInput = {},
}: GetOrdersByRegionQueryOptionsParams) => {
  const normalized = getOrdersByRegionQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.ordersByRegion.key, normalized],
    queryFn: () => getOrdersByRegion(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetOrdersByRegion = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersByRegionOptions = {}) =>
  useQuery({
    ...getOrdersByRegionQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
