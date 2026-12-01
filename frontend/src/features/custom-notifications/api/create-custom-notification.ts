import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiCreateCustomNotification } from '../types';
import { z } from 'zod';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

export const createCustomNotificationBodySchema = z.object({
  titleFr: z.string().min(1),
  titleAr: z.string().min(1),
  bodyFr: z.string().optional(),
  bodyAr: z.string().optional(),
  imageUrl: z.string().optional(),
  scheduledAt: z.string().min(1)
});

export type CreateCustomNotificationBody = z.infer<
  typeof createCustomNotificationBodySchema
>;

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const createCustomNotification = async ({
  body
}: {
  body: CreateCustomNotificationBody;
}): Promise<ApiCreateCustomNotification> => {
  return apiClient.post('/custom-notifications', body);
};
/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type Options = {
  mutationConfig?: TMutationConfig<typeof createCustomNotification>;
};

export const useCreateCustomNotification = ({
  mutationConfig
}: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: createCustomNotification,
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
