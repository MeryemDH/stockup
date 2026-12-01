/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { ApiResponseResetPassword } from '../types';
import { TMutationConfig } from '@lib/react-query';

// Constants
import { PASSWORD_REGEX } from '@shared/constants/regex';

// i18n
import i18n from '@i18n/index';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const resetPassword = ({
  body
}: {
  body: ResetPasswordInput;
}): Promise<ApiResponseResetPassword> => {
  return apiClient.post('/auth/reset-password', body);
};

/* ------------------------------------------------------------------------------- */
/*                                     Schema                                     */
/* ----------------------------------------------------------------------------- */
export const resetPasswordInputSchema = z.object({
  newPassword: z
    .string()
    .nonempty({
      message: i18n.t('auth.signIn.validation.password.required')
    })
    .regex(
      PASSWORD_REGEX,
      i18n.t('auth.signIn.validation.password.valid')
    ),
  resetPasswordToken: z.string()
});

/* ---------------------------------------------------------------------------- */
/*                                     Type                                    */
/* -------------------------------------------------------------------------- */
export type ResetPasswordInput = z.infer<typeof resetPasswordInputSchema>;

type UseResetPasswordOptions = {
  mutationConfig?: TMutationConfig<typeof resetPassword>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useResetPasswordMutation = ({
  mutationConfig
}: UseResetPasswordOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: resetPassword
  });
};
