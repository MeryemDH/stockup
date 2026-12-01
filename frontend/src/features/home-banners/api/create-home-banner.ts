import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { TMutationConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiCreateHomeBanner } from '../types';
import { HomeBannerTargetType } from '../types';

export const createHomeBannerBodySchema = z.object({
  title: z.string().min(1),
  imageUrl: z.string().url(),
  imagePublicId: z.string().optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().int().min(0).optional(),
  startAt: z.string().optional(),
  endAt: z.string().optional(),
  targetType: z.nativeEnum(HomeBannerTargetType).optional(),
  targetValue: z.string().optional()
});

export type CreateHomeBannerBody = z.infer<typeof createHomeBannerBodySchema>;

export const createHomeBanner = async ({
  body
}: {
  body: CreateHomeBannerBody;
}): Promise<ApiCreateHomeBanner> => {
  return apiClient.post('/home-banners', body);
};

type Options = {
  mutationConfig?: TMutationConfig<typeof createHomeBanner>;
};

export const useCreateHomeBanner = ({ mutationConfig }: Options = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: createHomeBanner,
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
