/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiGetCustomerOrders } from '../types';
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const getCustomerOrdersQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10)
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
export type GetCustomerOrdersQueryParamsInput = z.infer<
  typeof getCustomerOrdersQueryParamsSchema
>;

type GetCustomerOrdersQueryOptionsParams = {
  customerId: string;
  queryParamsInput?: Partial<GetCustomerOrdersQueryParamsInput>;
};

type UseGetCustomerOrdersOptions = {
  customerId: string;
  queryParamsInput?: Partial<GetCustomerOrdersQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCustomerOrdersQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const getCustomerOrders = (
  customerId: string,
  params: GetCustomerOrdersQueryParamsInput
): Promise<ApiGetCustomerOrders> => {
  const normalized = getCustomerOrdersQueryParamsSchema.parse(params);
  return apiClient.get(`/customers/${customerId}/orders`, { params: normalized });
};

/* -------------------------------------------------------------------------- */
/*                              Query Options                                 */
/* -------------------------------------------------------------------------- */
export const getCustomerOrdersQueryOptions = ({
  customerId,
  queryParamsInput = {}
}: GetCustomerOrdersQueryOptionsParams) => {
  const normalized = getCustomerOrdersQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.customers.getCustomerOrders.key, customerId, normalized],
    queryFn: () => getCustomerOrders(customerId, normalized),
    enabled: !!customerId
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useGetCustomerOrders = ({
  customerId,
  queryParamsInput,
  queryConfig
}: UseGetCustomerOrdersOptions) => {
  return useQuery({
    ...getCustomerOrdersQueryOptions({ customerId, queryParamsInput }),
    ...queryConfig
  });
};
