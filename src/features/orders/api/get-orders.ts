/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { ApiGetOrders } from '../types';
import { QueryConfig } from '@lib/react-query';
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { OrderStatus } from '@shared/types/enum';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getOrdersQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(INITIAL_PAGE),
  limit: limitQueryParamSchema.default(PAGE_SIZES[0]),
  status: z
    .enum([
      OrderStatus.PENDING,
      OrderStatus.CONFIRMED,
      OrderStatus.SHIPPED,
      OrderStatus.DELIVERED,
      OrderStatus.CANCELLED,
      OrderStatus.REFUNDED
    ])
    .optional(),
  search: z.string().optional()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */

export type GetOrdersQueryParamsInput = z.infer<
  typeof getOrdersQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getOrders = (
  params: GetOrdersQueryParamsInput
): Promise<ApiGetOrders> => {
  return apiClient.get('/orders/dashboard', { params });
};

/* -------------------------------------------------------------------------- */
/*                                     Options                                */
/* -------------------------------------------------------------------------- */

type GetOrdersQueryOptionsParams = {
  queryParamsInput?: Partial<GetOrdersQueryParamsInput>;
};

type UseGetOrdersOptions = {
  queryParamsInput?: Partial<GetOrdersQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getOrdersQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                          Query Options                                     */
/* -------------------------------------------------------------------------- */

export const getOrdersQueryOptions = ({
  queryParamsInput = {}
}: GetOrdersQueryOptionsParams) => {
  const normalized = getOrdersQueryParamsSchema.parse(queryParamsInput);
  const key = [queryKeys.orders.getOrders.key, normalized];

  return queryOptions({
    queryKey: key,
    queryFn: () => getOrders(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetOrders = ({
  queryParamsInput,
  queryConfig
}: UseGetOrdersOptions = {}) => {
  return useQuery({
    ...getOrdersQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
};
