/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Libs Dependencies
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { ApiGetCustomerNode } from '../types';
import { QueryConfig } from '@lib/react-query';

// Schemas
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { UserAccountStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getCustomersQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10),
  accountStatus: z
    .enum([UserAccountStatus.ACTIVE, UserAccountStatus.INACTIVE])
    .optional(),
  isVerified: z.union([
    z.boolean(),
    z.enum(['true', 'false']).transform((v) => v === 'true')
  ]).optional(),
  search: z.string().optional()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                            */
/* -------------------------------------------------------------------------- */
export type GetCustomersQueryParamsInput = z.infer<
  typeof getCustomersQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getCustomers = (
  params: GetCustomersQueryParamsInput
): Promise<ApiGetCustomerNode> => {
  const normalized = getCustomersQueryParamsSchema.parse(params);

  return apiClient.get('/customers', { params: normalized });
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type GetCustomersQueryOptionsParams = {
  queryParamsInput?: Partial<GetCustomersQueryParamsInput>;
};

type UseGetCustomersOptions = {
  queryParamsInput?: Partial<GetCustomersQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCustomersQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                          Query Options                                     */
/* -------------------------------------------------------------------------- */
export const getCustomersQueryOptions = ({
  queryParamsInput = {}
}: GetCustomersQueryOptionsParams) => {
  const normalized = getCustomersQueryParamsSchema.parse(queryParamsInput);
  const key = [queryKeys.customers.getCustomers.key, normalized];

  return queryOptions({
    queryKey: key,
    queryFn: () => getCustomers(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetCustomers = ({
  queryParamsInput,
  queryConfig
}: UseGetCustomersOptions = {}) => {
  return useQuery({
    ...getCustomersQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
};
