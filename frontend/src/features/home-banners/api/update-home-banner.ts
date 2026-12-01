import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiUpdateHomeBanner } from '../types';
import type { CreateHomeBannerBody } from './create-home-banner';

export type UpdateHomeBannerBody = Partial<CreateHomeBannerBody>;

export const updateHomeBanner = ({
  id,
  body
}: {
  id: string;
  body: UpdateHomeBannerBody;
}): Promise<ApiUpdateHomeBanner> => {
  return apiClient.patch(`/home-banners/${id}`, body);
};

type Options = {
  mutationConfig?: TMutationConfig<typeof updateHomeBanner>;
};

export const useUpdateHomeBanner = ({ mutationConfig }: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: updateHomeBanner,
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
