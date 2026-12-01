/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { ApiUpdateInternalUser } from '../types';
import { queryKeys } from '@shared/constants/query-keys';
import { UserAccountStatus, UserRole } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const updateInternalUserBodyInputSchema = z.object({
  role: z.enum([UserRole.ADMIN, UserRole.SUPPORT]).optional(),
  accountStatus: z
    .enum([UserAccountStatus.ACTIVE, UserAccountStatus.INACTIVE])
    .optional()
});

export const updateInternalUserParamsInputSchema = z.object({
  userId: z.string()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
type UpdateInternalUserBodyInput = z.infer<
  typeof updateInternalUserBodyInputSchema
>;

type UpdateInternalUserParamsInput = z.infer<
  typeof updateInternalUserParamsInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
const updateInternalUser = ({
  params,
  body
}: {
  params: UpdateInternalUserParamsInput;
  body: UpdateInternalUserBodyInput;
}): Promise<ApiUpdateInternalUser> => {
  return apiClient.patch(`/internal-users/${params.userId}`, body);
};

/* -------------------------------------------------------------------------- */
/*                                Mutation Options                            */
/* -------------------------------------------------------------------------- */
type UseUpdateInternalUserOptions = {
  mutationConfig?: TMutationConfig<typeof updateInternalUser>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useUpdateInternalUser = ({
  mutationConfig
}: UseUpdateInternalUserOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.internalUsers.getInternalUsers.key]
      });
      queryClient.invalidateQueries({
        queryKey: [queryKeys.internalUsers.getInternalUserById.key]
      });
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: updateInternalUser
  });
};
