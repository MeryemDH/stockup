/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { AdminUserNode } from '@features/internal-users/types';
import { CreateUserFormValues, EditUserFormValues } from '@shared/schemas/internal-user-form.schema';
import { UserAccountStatus, UserRole } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */
export const USER_CREATE_DEFAULTS: CreateUserFormValues = {
  email:           '',
  password:        '',
  confirmPassword: '',
  role:            UserRole.SUPPORT,
  username:        ''
};

export const USER_EDIT_DEFAULTS: EditUserFormValues = {
  email: '',
  username: '',
  role: UserRole.SUPPORT,
  accountStatus: undefined
};

/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */
export function buildUserEditDefaults(user: AdminUserNode): EditUserFormValues {
  return {
    email: user.email,
    username: user.username,
    role: user.role === UserRole.ADMIN ? UserRole.ADMIN : UserRole.SUPPORT,
    accountStatus: user.accountStatus as UserAccountStatus.ACTIVE | UserAccountStatus.INACTIVE
  };
}