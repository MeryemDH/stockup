/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { ApiUpdateInternalUser } from '@features/internal-users/types';
import i18n from '@i18n/index';
import { PASSWORD_REGEX } from '@shared/constants/regex';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const updateCredentialsBodyInputSchema = z.object({
  username: z.string().min(3, i18n.t('profile.usernameMinLength')).optional(),
  newPassword: z.string().regex(PASSWORD_REGEX, {
    message: i18n.t('auth.signIn.validation.password.valid')
  }).optional(),
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
type UpdateCredentialsBodyInput = z.infer<
  typeof updateCredentialsBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
const updateCredentials = (
  body: UpdateCredentialsBodyInput
): Promise<ApiUpdateInternalUser> => {
  return apiClient.patch('/internal-users/update-credentials', body);
};

/* -------------------------------------------------------------------------- */
/*                                Mutation Options                            */
/* -------------------------------------------------------------------------- */
type UseUpdateCredentialsOptions = {
  mutationConfig?: TMutationConfig<typeof updateCredentials>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useUpdateCredentials = ({
  mutationConfig
}: UseUpdateCredentialsOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: updateCredentials
  });
};
