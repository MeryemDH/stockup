/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiCreateInternalUser } from '../types';
import { UserRole } from '@shared/types/enum';
import i18n from '@i18n/index';
import { PASSWORD_REGEX } from '@shared/constants/regex';

/* -------------------------------------------------------------------------- */
/*                                     Schemas                                   */
/* -------------------------------------------------------------------------- */
export const CreateInternalUserBodyInputSchema = z.object({
  username: z.string().min(3),
  email: z
    .string()
    .nonempty({ message: i18n.t('auth.signIn.validation.email.required') })
    .email({ message: i18n.t('auth.signIn.validation.email.valid') }),
  password: z
    .string()
    .nonempty({ message: i18n.t('auth.signIn.validation.password.required') })
    .regex(PASSWORD_REGEX, {
      message: i18n.t('auth.signIn.validation.password.valid')
    }),
  role: z.enum([UserRole.ADMIN, UserRole.SUPPORT])
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */

export type CreateInternalUserBodyInput = z.infer<
  typeof CreateInternalUserBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const createInternalUser = ({
  body
}: {
  body: CreateInternalUserBodyInput;
}): Promise<ApiCreateInternalUser> => {
  return apiClient.post('/internal-users', body);
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type UseCreateInternalUserOptions = {
  mutationConfig?: TMutationConfig<typeof createInternalUser>;
};
/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useCreateInternalUser = ({
  mutationConfig
}: UseCreateInternalUserOptions = {}) => {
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
    mutationFn: createInternalUser,
    ...restConfig
  });
};
