/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiGetOrderById } from '../types';

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */

type GetOrderByIdParams = {
  orderId: string;
};

type UseGetOrderByIdOptions = {
  orderId: string;
  queryConfig?: QueryConfig<typeof getOrderByIdQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getOrderById = (
  params: GetOrderByIdParams
): Promise<ApiGetOrderById> => {
  return apiClient.get(`/orders/dashboard/${params.orderId}`);
};

/* -------------------------------------------------------------------------- */
/*                                Query Options                               */
/* -------------------------------------------------------------------------- */

export const getOrderByIdQueryOptions = ({ orderId }: GetOrderByIdParams) => {
  return queryOptions({
    queryKey: [queryKeys.orders.getOrderById.key, orderId],
    queryFn: () => getOrderById({ orderId }),
    enabled: !!orderId
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetOrderById = ({
  orderId,
  queryConfig
}: UseGetOrderByIdOptions) => {
  return useQuery({
    ...getOrderByIdQueryOptions({ orderId }),
    ...queryConfig
  });
};
