/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { User } from 'src/utils/types';

/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */
type InternalUserNode = Pick<
  User,
  | 'id'
  | 'username'
  | 'role'
  | 'email'
  | 'accountStatus'
  | 'createdAt'
  | 'updatedAt'
  | 'isVerified'
>;

export type { InternalUserNode };
