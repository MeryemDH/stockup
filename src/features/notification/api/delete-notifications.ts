/* -------------------------------------------------------------------------- */
/*                                     Dependencies                           */
/* -------------------------------------------------------------------------- */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const deleteNotifications = (
  notificationsIds: string[]
): Promise<{ data: { deletedCount: number } }> => {
  return apiClient.delete('/notifications', { data: { notificationsIds } });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseDeleteNotificationsOptions = {
  mutationConfig?: TMutationConfig<typeof deleteNotifications>;
};

export const useDeleteNotificationsMutation = ({
  mutationConfig
}: UseDeleteNotificationsOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: deleteNotifications,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.notifications.getNotifications.key]
      });
      queryClient.invalidateQueries({
        queryKey: [queryKeys.notifications.getUnreadCount.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig
  });
};
