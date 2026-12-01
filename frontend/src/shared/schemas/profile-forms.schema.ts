/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';
import i18n from '@i18n/index';
import { updateCredentialsBodyInputSchema } from '@features/profile/api/update-credentials';
import { PASSWORD_REGEX } from '@shared/constants/regex';

/* -------------------------------------------------------------------------- */
/*                                Schemas                                     */
/* -------------------------------------------------------------------------- */

/* ----------------------------- Info Schema -------------------------------- */
export const updateInfoSchema = () =>
  updateCredentialsBodyInputSchema.pick({
    username: true
  });

/* --------------------------- Security Schema ------------------------------ */
export const updateSecuritySchema = () =>
  updateCredentialsBodyInputSchema
    .pick({ newPassword: true })
    .extend({
      confirmPassword: z
        .string()
        .min(8, i18n.t('auth.signIn.validation.password.required'))
        .regex(PASSWORD_REGEX, {
          message: i18n.t('auth.signIn.validation.password.valid')
        })
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: i18n.t('profile.passwordMismatch'),
      path: ['confirmPassword']
    });

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
export type UpdateInfoFormValues = z.infer<ReturnType<typeof updateInfoSchema>>;

export type UpdateSecurityFormValues = z.infer<
  ReturnType<typeof updateSecuritySchema>
>;
