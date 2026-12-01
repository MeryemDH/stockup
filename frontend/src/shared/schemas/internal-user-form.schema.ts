/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';
import i18n from '@i18n/index';
import { UserAccountStatus, UserRole } from '@shared/types/enum';
import { PASSWORD_REGEX } from '@shared/constants/regex';

/* -------------------------------------------------------------------------- */
/*                                Schemas                                     */
/* -------------------------------------------------------------------------- */
export const createUserSchema = () =>
  z
    .object({
      email: z
        .string()
        .nonempty({ message: i18n.t('auth.signIn.validation.email.required') })
        .email({ message: i18n.t('auth.signIn.validation.email.valid') }),
      password: z
        .string()
        .nonempty({
          message: i18n.t('auth.signIn.validation.password.required')
        })
        .regex(PASSWORD_REGEX, {
          message: i18n.t('auth.signIn.validation.password.valid')
        }),
      confirmPassword: z
        .string()
        .nonempty(i18n.t('profile.confirmPasswordRequired')),
      role: z.enum([UserRole.ADMIN, UserRole.SUPPORT]),
      username: z
        .string()
        .nonempty(i18n.t('profile.usernameRequired'))
        .min(3, i18n.t('profile.usernameMinLength'))
    })
    .refine((d) => d.password === d.confirmPassword, {
      message: i18n.t('profile.passwordMismatch'),
      path: ['confirmPassword']
    });

export const editUserSchema = () =>
  z.object({
    email: z.string().email(),
    username: z.string().min(3),
    role: z.enum([UserRole.ADMIN, UserRole.SUPPORT]),
    accountStatus: z
      .enum([UserAccountStatus.ACTIVE, UserAccountStatus.INACTIVE])
      .optional()
  });

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
export type CreateUserFormValues = z.infer<ReturnType<typeof createUserSchema>>;
export type EditUserFormValues = z.infer<ReturnType<typeof editUserSchema>>;
