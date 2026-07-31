import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiDeleteHomeBanners } from '../types';

export const deleteHomeBannersBodySchema = z.object({
  bannerIds: z.array(z.string()).min(1)
});

export type DeleteHomeBannersBody = z.infer<typeof deleteHomeBannersBodySchema>;

export const deleteHomeBanners = ({
  body
}: {
  body: DeleteHomeBannersBody;
}): Promise<ApiDeleteHomeBanners> => {
  return apiClient.delete('/home-banners', { data: body });
};

type Options = {
  mutationConfig?: TMutationConfig<typeof deleteHomeBanners>;
};

export const useDeleteHomeBanners = ({ mutationConfig }: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: deleteHomeBanners,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.homeBanners.getHomeBanners.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
