/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';

import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const deleteDiscountsBodyInputSchema = z.object({
  discountIds: z.array(z.string()).min(1)
});

export type DeleteDiscountsBodyInput = z.infer<
  typeof deleteDiscountsBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const deleteDiscounts = ({
  body
}: {
  body: DeleteDiscountsBodyInput;
}): Promise<void> => {
  return apiClient.delete('/discount', { data: body });
};

/* -------------------------------------------------------------------------- */
/*                              Mutation Options                              */
/* -------------------------------------------------------------------------- */
type UseDeleteDiscountsOptions = {
  mutationConfig?: TMutationConfig<typeof deleteDiscounts>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useDeleteDiscountsMutation = ({
  mutationConfig
}: UseDeleteDiscountsOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: deleteDiscounts,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.discounts.getDiscounts.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig
  });
};
