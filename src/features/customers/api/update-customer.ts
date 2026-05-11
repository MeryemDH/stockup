/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { ApiUpdateCustomer } from '../types';
import { queryKeys } from '@shared/constants/query-keys';
import {
  UserAccountStatus,
  UserLegalVerificationStatus
} from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const updateCustomerBodyInputSchema = z.object({
  legalVerificationStatus: z
    .enum([
      UserLegalVerificationStatus.NOT_SUBMITTED,
      UserLegalVerificationStatus.PENDING,
      UserLegalVerificationStatus.APPROVED,
      UserLegalVerificationStatus.REJECTED
    ])
    .optional(),
  isVerified: z.boolean().optional(),
  accountStatus: z
    .enum([UserAccountStatus.ACTIVE, UserAccountStatus.INACTIVE])
    .optional()
});

export const updateCustomerParamsInputSchema = z.object({
  customerId: z.string()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
type UpdateCustomerBodyInput = z.infer<typeof updateCustomerBodyInputSchema>;
type UpdateCustomerParamsInput = z.infer<
  typeof updateCustomerParamsInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
const updateCustomer = ({
  params,
  body
}: {
  params: UpdateCustomerParamsInput;
  body: UpdateCustomerBodyInput;
}): Promise<ApiUpdateCustomer> => {
  console.log('[updateCustomer] →', { customerId: params.customerId, body });
  return apiClient
    .patch(`/customers/${params.customerId}/verification-status`, body)
    .then((res) => {
      console.log('[updateCustomer] ←', res);
      return res;
    })
    .catch((err) => {
      console.error('[updateCustomer] ✗', err);
      throw err;
    });
};
/* -------------------------------------------------------------------------- */
/*                                Mutation Options                            */
/* -------------------------------------------------------------------------- */
type UseUpdateCustomerOptions = {
  mutationConfig?: TMutationConfig<typeof updateCustomer>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useUpdateCustomer = ({
  mutationConfig
}: UseUpdateCustomerOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.customers.getCustomers.key]
      });
      queryClient.invalidateQueries({
        queryKey: [queryKeys.customers.getCustomerById.key]
      });
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: updateCustomer
  });
};
