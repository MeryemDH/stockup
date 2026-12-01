import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const markAsRead = (notificationId: string): Promise<void> => {
  return apiClient.patch(`/notifications/${notificationId}/read`);
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseMarkAsReadOptions = {
  mutationConfig?: TMutationConfig<typeof markAsRead>;
};

export const useMarkAsReadMutation = ({
  mutationConfig
}: UseMarkAsReadOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: markAsRead,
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
