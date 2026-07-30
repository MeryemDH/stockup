/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { CustomerTrendResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getCustomerTrendQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetCustomerTrendQueryParamsInput = z.infer<
  typeof getCustomerTrendQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getCustomerTrend = (
  params: GetCustomerTrendQueryParamsInput,
): Promise<CustomerTrendResponse> =>
  apiClient.get('/dashboard/customers/trend', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetCustomerTrend = ({
  queryParamsInput,
  queryConfig,
}: UseGetCustomerTrendOptions = {}) =>
  useQuery({
    ...getCustomerTrendQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
