import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { OrdersTrendResponse } from '../types';

const now = new Date();

export const getOrdersTrendQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetOrdersTrendQueryParamsInput = z.infer<
  typeof getOrdersTrendQueryParamsSchema
>;

export const getOrdersTrend = (
  params: GetOrdersTrendQueryParamsInput,
): Promise<OrdersTrendResponse> =>
  apiClient.get('/dashboard/orders/trend', { params });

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

export const useGetOrdersTrend = ({
  queryParamsInput,
  queryConfig,
}: UseGetOrdersTrendOptions = {}) =>
  useQuery({
    ...getOrdersTrendQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
