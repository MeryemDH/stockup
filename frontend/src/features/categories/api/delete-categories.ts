/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
// Lib dependencies
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';

// Constants
import { queryKeys } from '@shared/constants/query-keys';

// Types
import { ApiDeleteCategory } from '../types';

/* ------------------------------------------------------------------------------------- */
/*                                     Schemas                                          */
/* ----------------------------------------------------------------------------------- */
export const deleteCategoriesBodyInputSchema = z.object({
  categoryIds: z.array(z.string().cuid2()).min(1)
});

/* ------------------------------------------------------------------------------------- */
/*                                     Types                                            */
/* ----------------------------------------------------------------------------------- */
export type DeleteCategoriesBodyInput = z.infer<
  typeof deleteCategoriesBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const deleteCategories = ({
  body
}: {
  body: DeleteCategoriesBodyInput;
}): Promise<ApiDeleteCategory> => {
  return apiClient.delete('/categories', { data: body });
};

/* -------------------------------------------------------------------------- */
/*                              Mutation Options                              */
/* -------------------------------------------------------------------------- */
type useDeleteCategoriesOptions = {
  mutationConfig?: TMutationConfig<typeof deleteCategories>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useDeleteCategoriesMutation = ({
  mutationConfig
}: useDeleteCategoriesOptions = {}) => {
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
    mutationFn: deleteCategories,
    ...restConfig
  });
};
