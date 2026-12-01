/* ------------------------------------------------------------------------ */
/*                                 Types                                   */
/* ------------------------------------------------------------------------ */
import { UserAccountStatus, UserLegalVerificationStatus, UserRole } from '@shared/types/enum';

type User = {
  id: string;
  email: string;
  username: string;
  isVerified: boolean;
  role: UserRole;
  accountStatus: UserAccountStatus;
  createdAt: string;
  updatedAt: string;
  profile?: UserProfile;
};

type UserProfile = {
  id: string;
  phoneNumber: string;
  shopName: string;
  address: string;
  city: string;
  postalCode: string;
  mapsUrl: string;
  userImageUrl?: string;
  nationalIdImageUrl?: string;
  legalDocumentUrl?: string;
  legalVerificationStatus: UserLegalVerificationStatus;
  createdAt: string;
  updatedAt: string;
};

export type { User };
