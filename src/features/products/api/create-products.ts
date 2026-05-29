/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiCreateProduct } from '../types';
import { UploadedImageSchema } from '@shared/schemas/product-images.schema';
import { SaleUnit, StockStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const CreateProductBodyInputSchema = z.object({
  displayNameInFr: z.string().nonempty(),
  displayNameInEn: z.string().nonempty(),
  displayNameInAr: z.string().nonempty(),
  descriptionInFr: z.string().optional(),
  descriptionInEn: z.string().optional(),
  descriptionInAr: z.string().optional(),
  price: z.number().finite().min(0),
  stock: z.number().int().finite().min(0),
  maxQuantityPerOrder: z.number().int().finite().min(1).nullable().optional(),
  isActive: z.boolean(),
  categoryIds: z.array(z.string()).min(1),
  images: UploadedImageSchema.array().min(1),
  lowStockThreshold: z.number().int().finite().min(0),
  stockStatus: z.enum([
    StockStatus.IN_STOCK,
    StockStatus.OUT_OF_STOCK,
    StockStatus.LOW_STOCK
  ]),
  saleUnit: z.nativeEnum(SaleUnit).optional().default(SaleUnit.PIECE)
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
export type CreateProductBodyInput = z.infer<
  typeof CreateProductBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const createProduct = ({
  body
}: {
  body: CreateProductBodyInput;
}): Promise<ApiCreateProduct> => {
  return apiClient.post('/products', body);
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type UseCreateProductsOptions = {
  mutationConfig?: TMutationConfig<typeof createProduct>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useCreateProducts = ({
  mutationConfig
}: UseCreateProductsOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: createProduct,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.products.getProducts.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
