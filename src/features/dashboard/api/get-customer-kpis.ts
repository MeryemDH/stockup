/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { CustomerKpisResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getCustomerKpisQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetCustomerKpisQueryParamsInput = z.infer<
  typeof getCustomerKpisQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getCustomerKpis = (
  params: GetCustomerKpisQueryParamsInput,
): Promise<CustomerKpisResponse> =>
  apiClient.get('/dashboard/customers/kpis', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetCustomerKpis = ({
  queryParamsInput,
  queryConfig,
}: UseGetCustomerKpisOptions = {}) =>
  useQuery({
    ...getCustomerKpisQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
