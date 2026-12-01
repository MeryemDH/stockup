import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const markAllRead = (): Promise<void> =>{
  return apiClient.patch('/notifications/read-all');
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseMarkAllReadOptions = {
  mutationConfig?: TMutationConfig<typeof markAllRead>;
};

export const useMarkAllReadMutation = ({
  mutationConfig
}: UseMarkAllReadOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: markAllRead,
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
