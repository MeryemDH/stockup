/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { ApiResponseForgotPassword } from '../types';
import { TMutationConfig } from '@lib/react-query';

// i18n
import i18n from '@i18n/index';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const forgotPassword = ({
  body
}: {
  body: ForgotPasswordInput;
}): Promise<ApiResponseForgotPassword> => {
  return apiClient.post('/auth/forgot-password', body);
};

/* ------------------------------------------------------------------------------- */
/*                                     Schema                                     */
/* ----------------------------------------------------------------------------- */
export const forgotPasswordInputSchema = z.object({
  email: z
    .string()
    .nonempty({
      message: i18n.t('auth.signIn.validation.email.required')
    })
    .email({ message: i18n.t('auth.signIn.validation.email.valid') })
});

/* ---------------------------------------------------------------------------- */
/*                                     Type                                    */
/* -------------------------------------------------------------------------- */
export type ForgotPasswordInput = z.infer<typeof forgotPasswordInputSchema>;

type UseForgotPasswordOptions = {
  mutationConfig?: TMutationConfig<typeof forgotPassword>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useForgotPasswordMutation = ({
  mutationConfig
}: UseForgotPasswordOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: forgotPassword
  });
};
