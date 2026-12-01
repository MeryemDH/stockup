import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiDeleteCustomNotification } from '../types';
import { z } from 'zod';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const deleteCustomNotificationsBodyInputSchema = z.object({
  notificationsIds: z.array(z.string().cuid2()).min(1)
});

export type DeleteCustomNotificationsBodyInput = z.infer<
  typeof deleteCustomNotificationsBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const deleteCustomNotifications = ({
  body
}: {
  body: DeleteCustomNotificationsBodyInput;
}): Promise<ApiDeleteCustomNotification> => {
  return apiClient.delete('/custom-notifications', { data: body });
};

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type Options = {
  mutationConfig?: TMutationConfig<typeof deleteCustomNotifications>;
};

export const useDeleteCustomNotifications = ({
  mutationConfig
}: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: deleteCustomNotifications,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.customNotifications.getCustomNotifications.key]
      });
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.customNotifications.stats.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
