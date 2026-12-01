/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersRushHoursResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOrdersRushHoursQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetOrdersRushHoursQueryParamsInput = z.infer<
  typeof getOrdersRushHoursQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOrdersRushHours = (
  params: GetOrdersRushHoursQueryParamsInput,
): Promise<OrdersRushHoursResponse> =>
  apiClient.get('/dashboard/orders/rush-hours', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetOrdersRushHoursQueryOptionsParams = {
  queryParamsInput?: Partial<GetOrdersRushHoursQueryParamsInput>;
};

type UseGetOrdersRushHoursOptions = {
  queryParamsInput?: Partial<GetOrdersRushHoursQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOrdersRushHoursQueryOptions>;
};

export const getOrdersRushHoursQueryOptions = ({
  queryParamsInput = {},
}: GetOrdersRushHoursQueryOptionsParams) => {
  const normalized = getOrdersRushHoursQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.ordersRushHours.key, normalized],
    queryFn: () => getOrdersRushHours(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetOrdersRushHours = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersRushHoursOptions = {}) =>
  useQuery({
    ...getOrdersRushHoursQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
