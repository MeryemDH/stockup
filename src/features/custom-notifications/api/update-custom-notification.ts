import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { CreateCustomNotificationBody } from './create-custom-notification';
import { ApiUpdateCustomNotification } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type UpdateCustomNotificationBody =
  Partial<CreateCustomNotificationBody>;

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const updateCustomNotification = ({
  id,
  body
}: {
  id: string;
  body: UpdateCustomNotificationBody;
}): Promise<ApiUpdateCustomNotification> => {
  return apiClient.patch(`/custom-notifications/${id}`, body);
};

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type Options = {
  mutationConfig?: TMutationConfig<typeof updateCustomNotification>;
};

export const useUpdateCustomNotification = ({
  mutationConfig
}: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: updateCustomNotification,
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
