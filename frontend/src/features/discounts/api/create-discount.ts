/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiCreateDiscount } from '../types';
import { DiscountType } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const CreateDiscountBodySchema = z.object({
  name: z.string().min(1),
  discountType: z.nativeEnum(DiscountType),
  discountValue: z.number().positive(),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  productIds: z.array(z.string()).min(1)
});



/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
export type CreateDiscountBodyInput = z.infer<typeof CreateDiscountBodySchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const createDiscount = async ({
  body
}: {
  body: CreateDiscountBodyInput;
}): Promise<ApiCreateDiscount> => {
  console.log('📤 Create discount body:', body);

  const data = await apiClient.post('/discount', body);

  console.log('✅ Create discount response:', data);

  return data;
};
/* -------------------------------------------------------------------------- */
/*                             Mutation Options                                */
/* -------------------------------------------------------------------------- */
type UseCreateDiscountOptions = {
  mutationConfig?: TMutationConfig<typeof createDiscount>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useCreateDiscount = ({
  mutationConfig
}: UseCreateDiscountOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    mutationFn: createDiscount,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.discounts.getDiscounts.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => onError?.(...args),
    ...restConfig
  });
};
