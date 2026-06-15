import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { InactiveCustomersResponse } from '../types';

const now = new Date();

export const getInactiveCustomersQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetInactiveCustomersQueryParamsInput = z.infer<
  typeof getInactiveCustomersQueryParamsSchema
>;

export const getInactiveCustomers = (
  params: GetInactiveCustomersQueryParamsInput,
): Promise<InactiveCustomersResponse> =>
  apiClient.get('/dashboard/customers/inactive', { params });

type GetInactiveCustomersQueryOptionsParams = {
  queryParamsInput?: Partial<GetInactiveCustomersQueryParamsInput>;
};

type UseGetInactiveCustomersOptions = {
  queryParamsInput?: Partial<GetInactiveCustomersQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getInactiveCustomersQueryOptions>;
};

export const getInactiveCustomersQueryOptions = ({
  queryParamsInput = {},
}: GetInactiveCustomersQueryOptionsParams) => {
  const normalized = getInactiveCustomersQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.inactiveCustomers.key, normalized],
    queryFn: () => getInactiveCustomers(normalized),
  });
};

export const useGetInactiveCustomers = ({
  queryParamsInput,
  queryConfig,
}: UseGetInactiveCustomersOptions = {}) =>
  useQuery({
    ...getInactiveCustomersQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
