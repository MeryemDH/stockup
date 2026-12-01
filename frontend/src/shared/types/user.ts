
/* ------------------------------------------------------------------------ */
/*                                 Types                                   */
/* ------------------------------------------------------------------------ */
import { UserAccountStatus, UserRole } from '@shared/types/enum';
type UserProfile = {
  id: string;
  userId: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  country?: string;
  createdAt: string;
  updatedAt: string;
};

type User = {
  id: string;
  email: string;
  role: UserRole;
  accountStatus: UserAccountStatus;
  createdAt: string;
  updatedAt: string;
  profile?: UserProfile;
};

export type { User, UserProfile };
