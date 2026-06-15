import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersRushHoursResponse } from '../types';

const now = new Date();

export const getOrdersRushHoursQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetOrdersRushHoursQueryParamsInput = z.infer<
  typeof getOrdersRushHoursQueryParamsSchema
>;

export const getOrdersRushHours = (
  params: GetOrdersRushHoursQueryParamsInput,
): Promise<OrdersRushHoursResponse> =>
  apiClient.get('/dashboard/orders/rush-hours', { params });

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

export const useGetOrdersRushHours = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersRushHoursOptions = {}) =>
  useQuery({
    ...getOrdersRushHoursQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
