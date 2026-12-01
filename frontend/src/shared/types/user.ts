
/* ------------------------------------------------------------------------ */
/*                                 Types                                   */
/* ------------------------------------------------------------------------ */
import { UserAccountStatus, UserRole } from '@shared/types/enum';


type User = {
  id: string;
  email: string;
  username: string;
  isVerified: boolean;
  role: UserRole;
  accountStatus: UserAccountStatus;
  createdAt: string;
  updatedAt: string;
};



export type { User };

