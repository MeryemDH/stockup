import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { TopCustomersResponse } from '../types';

const now = new Date();

export const getTopCustomersBySpendingQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetTopCustomersBySpendingQueryParamsInput = z.infer<
  typeof getTopCustomersBySpendingQueryParamsSchema
>;

export const getTopCustomersBySpending = (
  params: GetTopCustomersBySpendingQueryParamsInput,
): Promise<TopCustomersResponse> =>
  apiClient.get('/dashboard/customers/top', { params });

type GetTopCustomersBySpendingQueryOptionsParams = {
  queryParamsInput?: Partial<GetTopCustomersBySpendingQueryParamsInput>;
};

type UseGetTopCustomersBySpendingOptions = {
  queryParamsInput?: Partial<GetTopCustomersBySpendingQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getTopCustomersBySpendingQueryOptions>;
};

export const getTopCustomersBySpendingQueryOptions = ({
  queryParamsInput = {},
}: GetTopCustomersBySpendingQueryOptionsParams) => {
  const normalized =
    getTopCustomersBySpendingQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.topCustomers.key, normalized],
    queryFn: () => getTopCustomersBySpending(normalized),
  });
};

export const useGetTopCustomersBySpending = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopCustomersBySpendingOptions = {}) =>
  useQuery({
    ...getTopCustomersBySpendingQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
