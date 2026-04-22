/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { UserAccountStatus } from '@shared/types/enum';
import { Badge } from './badge';
import { CellRoleBadge } from './datatable/components/CellRoleBadge';
import { User } from '@shared/types/user';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export function ProfileCardBadge({ user }: { user: User | null }) {
  const { i18n } = useTranslation();
/** ******************************** RENDERING ******************************* */
  return (
    <div className="mt-2 gap-2 flex flex-wrap justify-center">
      <CellRoleBadge user={user?.role} />
      <Badge
        variant="outline"
        className={
          user?.accountStatus == UserAccountStatus.ACTIVE
            ? 'bg-(--success)/15 text-(--success) border-(--success)/30'
            : 'bg-(--destructive)/15 text-(--destructive) border-(--destructive)/30'
        }
      >
        <span
          className={`mr-1.5 h-1.5 w-1.5 rounded-full inline-block ${user?.accountStatus == UserAccountStatus.ACTIVE ? 'bg-(--success)' : 'bg-(--destructive)'}`}
        />
        {user?.accountStatus == UserAccountStatus.ACTIVE
          ? i18n.t('common.active')
          : i18n.t('common.inactive')}
      </Badge>
    </div>
  );
}
