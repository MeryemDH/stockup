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
  titleEn: z.string().min(1),
  titleAr: z.string().min(1),
  bodyFr: z.string().min(1),
  bodyEn: z.string().min(1),
  bodyAr: z.string().min(1),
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
  console.log('Request body:', body);

  try {
    const response = await apiClient.post('/custom-notifications', body);

    console.log('Response:', response);

    return response;
  } catch (error) {
    console.error('Create notification error:', error);
    throw error;
  }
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
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
