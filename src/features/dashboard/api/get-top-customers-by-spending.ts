/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { TopCustomersResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getTopCustomersBySpendingQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetTopCustomersBySpendingQueryParamsInput = z.infer<
  typeof getTopCustomersBySpendingQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getTopCustomersBySpending = (
  params: GetTopCustomersBySpendingQueryParamsInput,
): Promise<TopCustomersResponse> =>
  apiClient.get('/dashboard/customers/top', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetTopCustomersBySpending = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopCustomersBySpendingOptions = {}) =>
  useQuery({
    ...getTopCustomersBySpendingQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
