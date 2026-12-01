/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { useSession } from '@shared/hooks/use-session';
import { formatDate } from '@shared/helpers/format-date-helper';
import { ProfileCardInfo } from '@shared/components/ui/profile-card-info';
import { ProfileCardBadge } from '@shared/components/ui/profile-card-badge';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function ProfileCard() {
  const { i18n } = useTranslation();
  const { user } = useSession();

  /* ******************************** RENDERING ******************************* */
  if (!user) return null;

  return (
    <div className="glass-card p-6 flex flex-col items-center text-center">
      <ProfileCardInfo user={user} />
      <p className="text-xs text-(--muted-foreground) mt-1">
        {i18n.t('profile.memberSince')}{' '}
        {formatDate(user.createdAt, 'MMMM yyyy', i18n.language)}
      </p>
      <ProfileCardBadge user={user} />
    </div>
  );
}
