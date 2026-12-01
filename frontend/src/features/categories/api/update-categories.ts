/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';

// Types
import { TMutationConfig } from '@lib/react-query';
import { ApiUpdateCategory } from '../types';

// Schemas
import { CreateCategoryBodyInputSchema as CreateCategorySchema } from './create-categories';
import { queryKeys } from '@shared/constants/query-keys';

/* ------------------------------------------------------------------------------------- */
/*                                     Schemas                                          */
/* ----------------------------------------------------------------------------------- */
export const updatecategoriesBodyInputSchema = CreateCategorySchema;

export const updateCategoriesParamsInputSchema = z.object({
  categoryId: z.string().cuid2()
});

/* ------------------------------------------------------------------------------------- */
/*                                     Types                                            */
/* ----------------------------------------------------------------------------------- */
type updatecategoriesBodyInput = z.infer<
  typeof updatecategoriesBodyInputSchema
>;

type updateCategoriesParamsInput = z.infer<
  typeof updateCategoriesParamsInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                              API                                           */
/* -------------------------------------------------------------------------- */
const updateCategories = ({
  params,
  body
}: {
  params: updateCategoriesParamsInput;
  body: updatecategoriesBodyInput;
}): Promise<ApiUpdateCategory> => {
  return apiClient.patch(`/categories/${params.categoryId}`, body);
};

/* ------------------------------------------------------------------------- */
/*                               Mutation Options                          */
/* ---------------------------------------------------------------------- */
type UseUpdateCategoriesOptions = {
  mutationConfig?: TMutationConfig<typeof updateCategories>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useUpdateCategories = ({
  mutationConfig
}: UseUpdateCategoriesOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.categories.getCategories.key]
      });
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: updateCategories
  });
};
