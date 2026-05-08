/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiCreateCategory } from '../types';

/* -------------------------------------------------------------------------- */
/*                                     Schemas                                   */
/* -------------------------------------------------------------------------- */
export const CreateCategoryBodyInputSchema = z.object({
  displayNameInFr: z.string().nonempty(),
  displayNameInEn: z.string().nonempty(),
  displayNameInAr: z.string().nonempty(),
  descriptionInFr: z.string().optional(),
  descriptionInEn: z.string().optional(),
  descriptionInAr: z.string().optional(),
  isActive: z.boolean(),
  isPopular: z.boolean().optional()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */

export type CreateCategoryBodyInput = z.infer<
  typeof CreateCategoryBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const createCategory = async ({
  body
}: {
  body: CreateCategoryBodyInput;
}): Promise<ApiCreateCategory> => {
  console.log('📤 Create category body:', body);

  const response = await apiClient.post('/categories', body);

  console.log('✅ Create category response:', response.data);

  return response.data;
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type UseCreateCategoriesOptions = {
  mutationConfig?: TMutationConfig<typeof createCategory>;
};
/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useCreateCategories = ({
  mutationConfig
}: UseCreateCategoriesOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.categories.getCategories.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    mutationFn: createCategory,
    ...restConfig
  });
};
