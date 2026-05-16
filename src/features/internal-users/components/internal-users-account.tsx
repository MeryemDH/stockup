/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { UserAccountStatus } from '@shared/types/enum';
import { AdminUserNode } from '../types';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
type internalUserAccountInfoProps = {
  user: AdminUserNode;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function InternalUserAccount({ user }: internalUserAccountInfoProps) {
  const { i18n } = useTranslation();

  const infoCells = [
    { label: i18n.t('users.email'), value: user.email },
    { label: i18n.t('users.role'), value: user.role },
    {
      label: i18n.t('common.status'),
      value:
        user.accountStatus === UserAccountStatus.ACTIVE
          ? i18n.t('common.active')
          : i18n.t('common.inactive')
    },
    {
      label: i18n.t('users.verified'),
      value: user.isVerified
        ? i18n.t('common.verified')
        : i18n.t('common.unverified')
    }
  ];

  return (

    <div className="glass-card p-6">
   
      <h2 className="text-base font-heading font-bold mb-4">
        {i18n.t('users.profile.accountInfo')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {infoCells.map((cell, i) => (
          <div key={i} className="rounded-(--radius) bg-(--muted) p-3">
            <p className="text-[10px] font-medium uppercase tracking-wider text-(--muted-foreground)">
              {cell.label}
            </p>
            <p className="text-sm font-semibold text-(--foreground) mt-1">
              {cell.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
