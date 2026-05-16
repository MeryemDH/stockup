/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';

import { queryKeys } from '@shared/constants/query-keys';

import { ApiDeleteProduct } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const deleteProductsBodyInputSchema = z.object({
  productIds: z.array(z.string().cuid2()).min(1)
});

export type DeleteProductsBodyInput = z.infer<
  typeof deleteProductsBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const deleteProducts = ({
  body
}: {
  body: DeleteProductsBodyInput;
}): Promise<ApiDeleteProduct> => {
  return apiClient.delete('/products', { data: body });
};

/* -------------------------------------------------------------------------- */
/*                              Mutation Options                              */
/* -------------------------------------------------------------------------- */
type UseDeleteProductsOptions = {
  mutationConfig?: TMutationConfig<typeof deleteProducts>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useDeleteProductsMutation = ({
  mutationConfig
}: UseDeleteProductsOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.products.getProducts.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    mutationFn: deleteProducts,
    ...restConfig
  });
};
