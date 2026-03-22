/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { useMutation } from '@tanstack/react-query';
//import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { TMutationConfig } from '@lib/react-query';
import { ApiResponseSignIn } from '../types';
import { z } from 'zod';
import i18n from '@i18n/index';
import { PASSWORD_REGEX } from '@shared/constants/regex';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const signIn = ({
  body
}: {
  body: SignInInput;
}): Promise<ApiResponseSignIn> => {
  return apiClient.post('/auth/sign-in', body);
};

/* ------------------------------------------------------------------------------- */
/*                                     Schema                                     */
/* ----------------------------------------------------------------------------- */

export const signInInputSchema = z.object({
  email: z
    .string()
    .nonempty({ message: i18n.t('auth.signIn.validation.email.required') })
    .email({ message: i18n.t('auth.signIn.validation.email.valid') }),
  password: z
    .string()
    .nonempty({ message: i18n.t('auth.signIn.validation.password.required') })
    .regex(PASSWORD_REGEX, {
      message: i18n.t('auth.signIn.validation.password.valid')
    })
});

/* ---------------------------------------------------------------------------- */
/*                                     Type                                    */
/* -------------------------------------------------------------------------- */
export type SignInInput = z.infer<typeof signInInputSchema>;

type UseSignInOptions = {
  mutationConfig?: TMutationConfig<typeof signIn>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useSignInMutation = ({
  mutationConfig
}: UseSignInOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    ...restConfig,
    mutationFn: signIn
  });
};
