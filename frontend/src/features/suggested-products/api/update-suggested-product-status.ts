import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';

export const updateSuggestedProductStatusBodySchema = z
  .object({
    isRead: z.boolean().optional(),
    isDone: z.boolean().optional()
  })
  .refine((value) => value.isRead !== undefined || value.isDone !== undefined);

export type UpdateSuggestedProductStatusBody = z.infer<
  typeof updateSuggestedProductStatusBodySchema
>;

type UpdateSuggestedProductStatusParams = {
  suggestionId: string;
  body: UpdateSuggestedProductStatusBody;
};

export const updateSuggestedProductStatus = ({
  suggestionId,
  body
}: UpdateSuggestedProductStatusParams) =>
  apiClient.patch(`/suggested-products/dashboard/${suggestionId}/status`, body);

type Options = {
  mutationConfig?: TMutationConfig<typeof updateSuggestedProductStatus>;
};

export const useUpdateSuggestedProductStatus = ({
  mutationConfig
}: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: updateSuggestedProductStatus,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.suggestedProducts.getSuggestedProducts.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
