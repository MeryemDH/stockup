/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersByStatusResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOrdersByStatusQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetOrdersByStatusQueryParamsInput = z.infer<
  typeof getOrdersByStatusQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOrdersByStatus = (
  params: GetOrdersByStatusQueryParamsInput,
): Promise<OrdersByStatusResponse> =>
  apiClient.get('/dashboard/orders/by-status', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetOrdersByStatusQueryOptionsParams = {
  queryParamsInput?: Partial<GetOrdersByStatusQueryParamsInput>;
};

type UseGetOrdersByStatusOptions = {
  queryParamsInput?: Partial<GetOrdersByStatusQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOrdersByStatusQueryOptions>;
};

export const getOrdersByStatusQueryOptions = ({
  queryParamsInput = {},
}: GetOrdersByStatusQueryOptionsParams) => {
  const normalized = getOrdersByStatusQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.ordersByStatus.key, normalized],
    queryFn: () => getOrdersByStatus(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetOrdersByStatus = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersByStatusOptions = {}) =>
  useQuery({
    ...getOrdersByStatusQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
