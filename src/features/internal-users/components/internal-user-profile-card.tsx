/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, Lock, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { ProfileCardInfo } from '@shared/components/ui/profile-card-info';
import { ProfileCardBadge } from '@shared/components/ui/profile-card-badge';
import { formatDate } from '@shared/helpers/format-date-helper';
import { UserAccountStatus } from '@shared/types/enum';
import { AdminUserNode } from '../types';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
type InternalUserProfileCardProps = {
  user: AdminUserNode;
  onEdit: () => void;
  onDeactivate: () => void;
  onDelete: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function InternalUserProfileCard({
  user,
  onEdit,
  onDeactivate,
  onDelete,
}: InternalUserProfileCardProps) {
  const { i18n } = useTranslation();

  /* ******************************** RENDERING ******************************* */
  return (

    <div className="glass-card relative overflow-hidden p-6 pt-20 flex flex-col items-center text-center">
      <ProfileCardInfo user={user} />
      <ProfileCardBadge user={user} />

      <div className="w-full h-px bg-(--border) my-4" />

      {/* Meta info */}
      <div className="w-full space-y-2 text-left">
        {[
          {
            icon: <Calendar className="h-4 w-4" />,
            label: i18n.t('profile.memberSince'),
            value: user.createdAt 
              ? formatDate(user.createdAt, 'PP', i18n.language)
              : i18n.t('common.notAvailable', { defaultValue: 'N/A' }),
          },
          {
            icon: <Clock className="h-4 w-4" />,
            label: i18n.t('profile.lastUpdated'),
            value: user.updatedAt 
              ? formatDate(user.updatedAt, 'PP', i18n.language)
              : i18n.t('common.notAvailable', { defaultValue: 'N/A' }),
          },
        ].map((row, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-(--muted-foreground)">{row.icon}</span>
            <span className="text-xs text-(--muted-foreground) flex-1">{row.label}</span>
            <span className="text-xs font-medium text-(--foreground)">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="w-full h-px bg-(--border) my-4" />

      {/* Actions */}
      <div className="w-full flex flex-col gap-2">
        <Button variant="outline" className="w-full justify-center" onClick={onEdit}>
          <Pencil className="h-4 w-4 mr-2" />
          {i18n.t('common.edit')}
        </Button>

        {user.accountStatus === UserAccountStatus.ACTIVE && (
          <Button
            variant="outline"
            className="w-full justify-center text-(--warning) border-(--warning)/40 hover:border-(--warning)"
            onClick={onDeactivate}
          >
            <Lock className="h-4 w-4 mr-2" />
            {i18n.t('common.desactiver')}
          </Button>
        )}

        <Button
          variant="outline"
          className="w-full justify-center text-(--destructive) border-(--destructive)/40 hover:border-(--destructive)"
          onClick={onDelete}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          {i18n.t('common.delete')}
        </Button>
      </div>
    </div>
    
  );
}