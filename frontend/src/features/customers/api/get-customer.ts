/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiGetCustomerById } from '../types';

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
type GetCustomerByIdParams = {
  customerId: string;
};

type UseGetCustomerByIdOptions = {
  customerId: string;
  queryConfig?: QueryConfig<typeof getCustomerByIdQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const getCustomerById = (
  params: GetCustomerByIdParams
): Promise<ApiGetCustomerById> => {
  return apiClient.get(`/customers/${params.customerId}`);
};

/* -------------------------------------------------------------------------- */
/*                                Query Options                               */
/* -------------------------------------------------------------------------- */
export const getCustomerByIdQueryOptions = ({
  customerId
}: GetCustomerByIdParams) => {
  return queryOptions({
    queryKey: [queryKeys.customers.getCustomerById.key, customerId],
    queryFn: () => getCustomerById({ customerId }),
    enabled: !!customerId
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useGetCustomerById = ({
  customerId,
  queryConfig
}: UseGetCustomerByIdOptions) => {
  return useQuery({
    ...getCustomerByIdQueryOptions({ customerId }),
    ...queryConfig
  });
};
