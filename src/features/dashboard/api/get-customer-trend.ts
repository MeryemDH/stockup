import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { CustomerTrendResponse } from '../types';

const now = new Date();

export const getCustomerTrendQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetCustomerTrendQueryParamsInput = z.infer<
  typeof getCustomerTrendQueryParamsSchema
>;

export const getCustomerTrend = (
  params: GetCustomerTrendQueryParamsInput,
): Promise<CustomerTrendResponse> =>
  apiClient.get('/dashboard/customers/trend', { params });

type GetCustomerTrendQueryOptionsParams = {
  queryParamsInput?: Partial<GetCustomerTrendQueryParamsInput>;
};

type UseGetCustomerTrendOptions = {
  queryParamsInput?: Partial<GetCustomerTrendQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCustomerTrendQueryOptions>;
};

export const getCustomerTrendQueryOptions = ({
  queryParamsInput = {},
}: GetCustomerTrendQueryOptionsParams) => {
  const normalized = getCustomerTrendQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.customerTrend.key, normalized],
    queryFn: () => getCustomerTrend(normalized),
  });
};

export const useGetCustomerTrend = ({
  queryParamsInput,
  queryConfig,
}: UseGetCustomerTrendOptions = {}) =>
  useQuery({
    ...getCustomerTrendQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
