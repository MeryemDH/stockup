/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { AccountStatus } from 'src/utils/enums';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';

/* -------------------------------------------------------------------------- */
/*                        Check User Status helper                            */
/* -------------------------------------------------------------------------- */

/**
 * Ensures that the user can login by checking the account status.
 * If the account status is not ACTIVE, throws an AppException with the appropriate error message.
 * @param {AccountStatus} accountStatus - The account status to check.
 * @throws {AppException} - If the account status is not ACTIVE.
 */
export function checkUserStatus(accountStatus: AccountStatus): void {
  switch (accountStatus) {
    case AccountStatus.ACTIVE:
      return;

    case AccountStatus.INACTIVE:
      throw new AppException(ERRORS.auth.accountInactive);

    default:
      throw new AppException(ERRORS.auth.accountInactive);
  }
}
