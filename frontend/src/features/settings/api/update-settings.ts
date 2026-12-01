/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { Settings } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

export const updateSettingsSchema = z.object({
  minOrderAmount: z.number().min(0).nullable().optional()
});

export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const updateSettings = (body: UpdateSettingsInput): Promise<{ data: Settings }> => {
  return apiClient.patch('/settings', body);
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseUpdateSettingsOptions = {
  mutationConfig?: TMutationConfig<typeof updateSettings>;
};

export const useUpdateSettingsMutation = ({
  mutationConfig
}: UseUpdateSettingsOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: updateSettings,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.settings.getSettings.key] });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig
  });
};
