/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersTrendResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOrdersTrendQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetOrdersTrendQueryParamsInput = z.infer<
  typeof getOrdersTrendQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOrdersTrend = (
  params: GetOrdersTrendQueryParamsInput,
): Promise<OrdersTrendResponse> =>
  apiClient.get('/dashboard/orders/trend', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetOrdersTrendQueryOptionsParams = {
  queryParamsInput?: Partial<GetOrdersTrendQueryParamsInput>;
};

type UseGetOrdersTrendOptions = {
  queryParamsInput?: Partial<GetOrdersTrendQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOrdersTrendQueryOptions>;
};

export const getOrdersTrendQueryOptions = ({
  queryParamsInput = {},
}: GetOrdersTrendQueryOptionsParams) => {
  const normalized = getOrdersTrendQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.ordersTrend.key, normalized],
    queryFn: () => getOrdersTrend(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetOrdersTrend = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersTrendOptions = {}) =>
  useQuery({
    ...getOrdersTrendQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
