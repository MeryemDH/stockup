import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersByRegionResponse } from '../types';

const now = new Date();

export const getOrdersByRegionQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetOrdersByRegionQueryParamsInput = z.infer<
  typeof getOrdersByRegionQueryParamsSchema
>;

export const getOrdersByRegion = (
  params: GetOrdersByRegionQueryParamsInput,
): Promise<OrdersByRegionResponse> =>
  apiClient.get('/dashboard/orders/by-region', { params });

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

export const useGetOrdersByRegion = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersByRegionOptions = {}) =>
  useQuery({
    ...getOrdersByRegionQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
