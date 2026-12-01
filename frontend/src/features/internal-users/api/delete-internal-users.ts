/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';

import { queryKeys } from '@shared/constants/query-keys';

import { ApiDeleteInternalUser } from '../types';

/* ------------------------------------------------------------------------------------- */
/*                                     Schemas                                          */
/* ----------------------------------------------------------------------------------- */
export const deleteInternalUsersBodyInputSchema = z.object({
  internalUserIds: z.array(z.string().cuid2()).min(1)
});

/* ------------------------------------------------------------------------------------- */
/*                                     Types                                            */
/* ----------------------------------------------------------------------------------- */
export type DeleteInternalUsersBodyInput = z.infer<
  typeof deleteInternalUsersBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const deleteInternalUsers = ({
  body
}: {
  body: DeleteInternalUsersBodyInput;
}): Promise<ApiDeleteInternalUser> => {
  return apiClient.delete('/internal-users', { data: body });
};

/* -------------------------------------------------------------------------- */
/*                              Mutation Options                              */
/* -------------------------------------------------------------------------- */
type UseDeleteInternalUsersOptions = {
  mutationConfig?: TMutationConfig<typeof deleteInternalUsers>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useDeleteInternalUsersMutation = ({
  mutationConfig
}: UseDeleteInternalUsersOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.internalUsers.getInternalUsers.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    mutationFn: deleteInternalUsers,
    ...restConfig
  });
};