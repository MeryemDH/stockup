/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrderKpisResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOrderKpisQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetOrderKpisQueryParamsInput = z.infer<typeof getOrderKpisQueryParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getOrderKpis = (
  params: GetOrderKpisQueryParamsInput,
): Promise<OrderKpisResponse> =>
  apiClient.get('/dashboard/orders/kpis', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetOrderKpisQueryOptionsParams = {
  queryParamsInput?: Partial<GetOrderKpisQueryParamsInput>;
};

type UseGetOrderKpisOptions = {
  queryParamsInput?: Partial<GetOrderKpisQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOrderKpisQueryOptions>;
};

export const getOrderKpisQueryOptions = ({
  queryParamsInput = {},
}: GetOrderKpisQueryOptionsParams) => {
  const normalized = getOrderKpisQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.dashboard.orderKpis.key, normalized],
    queryFn: () => getOrderKpis(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetOrderKpis = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrderKpisOptions = {}) =>
  useQuery({
    ...getOrderKpisQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
