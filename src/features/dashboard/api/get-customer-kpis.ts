import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { CustomerKpisResponse } from '../types';

const now = new Date();

export const getCustomerKpisQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetCustomerKpisQueryParamsInput = z.infer<
  typeof getCustomerKpisQueryParamsSchema
>;

export const getCustomerKpis = (
  params: GetCustomerKpisQueryParamsInput,
): Promise<CustomerKpisResponse> =>
  apiClient.get('/dashboard/customers/kpis', { params });

type GetCustomerKpisQueryOptionsParams = {
  queryParamsInput?: Partial<GetCustomerKpisQueryParamsInput>;
};

type UseGetCustomerKpisOptions = {
  queryParamsInput?: Partial<GetCustomerKpisQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCustomerKpisQueryOptions>;
};

export const getCustomerKpisQueryOptions = ({
  queryParamsInput = {},
}: GetCustomerKpisQueryOptionsParams) => {
  const normalized = getCustomerKpisQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.customerKpis.key, normalized],
    queryFn: () => getCustomerKpis(normalized),
  });
};

export const useGetCustomerKpis = ({
  queryParamsInput,
  queryConfig,
}: UseGetCustomerKpisOptions = {}) =>
  useQuery({
    ...getCustomerKpisQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
