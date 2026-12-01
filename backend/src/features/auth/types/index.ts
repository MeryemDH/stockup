/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { User, Profile } from 'src/utils/types';

/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */

type UserWithProfile = User & { profile: Profile | null };
type UserCredentials = Pick<UserWithProfile, 'email' | 'password'>;
type MobileUser = Omit<UserWithProfile, 'password'>;
type SafeUser = Omit<User, 'password'>;
type JwtRefreshPayload = { user: MobileUser; oldTokenId: string };

type JwtPayload = {
  sub: string;
  role: string;
  iat: number;
};
export type {
  UserCredentials,
  SafeUser,
  MobileUser,
  JwtRefreshPayload,
  JwtPayload,
};
