/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { InactiveCustomersResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getInactiveCustomersQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetInactiveCustomersQueryParamsInput = z.infer<
  typeof getInactiveCustomersQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getInactiveCustomers = (
  params: GetInactiveCustomersQueryParamsInput,
): Promise<InactiveCustomersResponse> =>
  apiClient.get('/dashboard/customers/inactive', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetInactiveCustomers = ({
  queryParamsInput,
  queryConfig,
}: UseGetInactiveCustomersOptions = {}) =>
  useQuery({
    ...getInactiveCustomersQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
