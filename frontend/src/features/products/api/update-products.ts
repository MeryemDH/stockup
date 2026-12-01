/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiUpdateProduct } from '../types';
import { CreateProductBodyInputSchema as CreateProductSchema } from './create-products';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const UpdateProductBodyInputSchema = CreateProductSchema;

export const UpdateProductsParamsInputSchema = z.object({
  productId: z.string().cuid2()
});

/* ------------------------------------------------------------------------------------- */
/*                                     Types                                            */
/* ----------------------------------------------------------------------------------- */

export type UpdateProductsParamsInput = z.infer<
  typeof UpdateProductsParamsInputSchema
>;
export type UpdateProductBodyInput = z.infer<
  typeof UpdateProductBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const updateProduct = ({
  params,
  body
}: {
  params: UpdateProductsParamsInput;
  body: UpdateProductBodyInput;
}): Promise<ApiUpdateProduct> => {
  console.log('[updateProduct] body sent:', JSON.stringify(body, null, 2));
  return apiClient.patch(`/products/${params.productId}`, body);
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */
type UseUpdateProductsOptions = {
  mutationConfig?: TMutationConfig<typeof updateProduct>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useUpdateProducts = ({
  mutationConfig
}: UseUpdateProductsOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: async (...args) => {
      await queryClient.refetchQueries({
        queryKey: [queryKeys.products.getProducts.key],
        type: 'active',
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
