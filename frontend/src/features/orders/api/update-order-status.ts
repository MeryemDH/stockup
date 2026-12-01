import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { OrderStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const updateOrderStatusBodySchema = z.object({
  status: z.nativeEnum(OrderStatus)
});

export type UpdateOrderStatusBodyInput = z.infer<typeof updateOrderStatusBodySchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const updateOrderStatus = ({
  orderId,
  body
}: {
  orderId: string;
  body: UpdateOrderStatusBodyInput;
}): Promise<void> => {
  return apiClient.patch(`/orders/dashboard/status/${orderId}`, body);
};

/* -------------------------------------------------------------------------- */
/*                              Mutation Options                              */
/* -------------------------------------------------------------------------- */

type UseUpdateOrderStatusOptions = {
  mutationConfig?: TMutationConfig<typeof updateOrderStatus>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useUpdateOrderStatusMutation = ({
  mutationConfig
}: UseUpdateOrderStatusOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: updateOrderStatus,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.orders.getOrders.key] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.orders.getOrderById.key] });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig
  });
};
