/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { User, Profile } from 'src/utils/types';

/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */

type UserWithProfile = User & { profile: Profile | null };
type UserCredentials = Pick<UserWithProfile, 'email' | 'password'>;
type SafeUser = Omit<UserWithProfile, 'password'>;
type JwtRefreshPayload = { user: SafeUser; oldTokenId: string };
type JwtPayload = {
  sub: string;
  role: string;
  iat: number;
};
export type { UserCredentials, SafeUser, JwtRefreshPayload, JwtPayload };
