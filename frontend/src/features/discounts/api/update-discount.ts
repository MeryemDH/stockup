/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiUpdateDiscount } from '../types';
import { CreateDiscountBodySchema } from './create-discount';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const UpdateDiscountBodySchema = CreateDiscountBodySchema.partial();

export const UpdateDiscountParamsSchema = z.object({
  discountId: z.string()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
export type UpdateDiscountBodyInput = z.infer<typeof UpdateDiscountBodySchema>;
export type UpdateDiscountParamsInput = z.infer<typeof UpdateDiscountParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const updateDiscount = async ({
  params,
  body
}: {
  params: UpdateDiscountParamsInput;
  body: UpdateDiscountBodyInput;
}): Promise<ApiUpdateDiscount> => {
   console.log('📤 Update discount body:', body);

  const data = await apiClient.patch(`/discount/${params.discountId}`, body);

  console.log('✅ Update discount response:', data);

  return data;
};

/* -------------------------------------------------------------------------- */
/*                             Mutation Options                                */
/* -------------------------------------------------------------------------- */
type UseUpdateDiscountOptions = {
  mutationConfig?: TMutationConfig<typeof updateDiscount>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useUpdateDiscount = ({
  mutationConfig
}: UseUpdateDiscountOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: updateDiscount,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.discounts.getDiscounts.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
