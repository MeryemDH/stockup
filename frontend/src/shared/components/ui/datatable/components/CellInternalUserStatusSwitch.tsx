/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { UserAccountStatus } from '@shared/types/enum';
import { Switch } from '../../switch';

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function CellInternalUserStatusSwitch({
  accountStatus
}: {
  accountStatus: UserAccountStatus;
}) {
  return <Switch checked={accountStatus === UserAccountStatus.ACTIVE} />;
}
