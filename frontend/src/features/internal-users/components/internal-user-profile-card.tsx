/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import {
  Calendar,
  Clock,
  Lock,
  Pencil,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import { Button } from '@shared/components/ui/button';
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
};

/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */
function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function InternalUserProfileCard({
  user,
  onEdit,
  onDeactivate,
  onDelete
}: InternalUserProfileCardProps) {
  const { i18n } = useTranslation();

  const metaRows = [
    {
      icon: <Calendar className="h-4 w-4" />,
      label: i18n.t('profile.memberSince'),
      value: user.createdAt
        ? formatDate(user.createdAt, 'PP', i18n.language)
        : i18n.t('common.notAvailable', { defaultValue: 'N/A' })
    },
    {
      icon: <Clock className="h-4 w-4" />,
      label: i18n.t('profile.lastUpdated'),
      value: user.updatedAt
        ? formatDate(user.updatedAt, 'PP', i18n.language)
        : i18n.t('common.notAvailable', { defaultValue: 'N/A' })
    }
  ];

  return (
    <div className="glass-card overflow-hidden">
      {/* ── Banner ───────────────────────────────────────────────────────── */}
      <div
        className="relative h-20 rounded-t-(--radius)"
        style={{
          background:
            'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)'
        }}
      >
        {/* Actions Right */}
        <div className="absolute right-6 top-1/2 flex -translate-y-1/2 items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full border border-white/20 text-white hover:bg-white/10"
            onClick={onEdit}
          >
            <Pencil className="h-4 w-4" />
          </Button>

          {user.accountStatus === UserAccountStatus.ACTIVE && (
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-yellow-500/40 text-yellow-400 hover:bg-yellow-500/10"
              onClick={onDeactivate}
            >
              <Lock className="h-4 w-4" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full border border-red-500/40 text-red-400 hover:bg-red-500/10"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="pb-6 px-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          {/* Left Section */}
          <div className="flex flex-row items-center gap-4">
            {/* Avatar */}
            <div className="relative shrink-0 -mt-10">
              <div
                className="h-20 w-20 rounded-full flex items-center justify-center
                     text-xl font-semibold text-white
                     ring-[3px] ring-(--background)"
                style={{ background: 'var(--primary)' }}
              >
                {getInitials(user.username ?? user.email)}
              </div>

              {user.isVerified && (
                <span
                  className="absolute bottom-0 right-0
                       flex h-4 w-4 items-center justify-center
                       rounded-full bg-blue-500
                       ring-2 ring-(--background)"
                >
                  <ShieldCheck className="h-3 w-3 text-white" />
                </span>
              )}
            </div>

            {/* User Infos */}
            <div className="flex flex-col">
              <p className="text-lg font-heading font-bold text-(--foreground)">
                {user.username}
              </p>

              <p className="text-sm text-(--muted-foreground)">{user.email}</p>

              <div className="flex flex-row items-center gap-2">
                <ProfileCardBadge user={user} />
              </div>
            </div>
          </div>

          {/* Right Meta Infos */}
          <div className="flex items-center gap-6 pt-4">
           

            {metaRows.map((row, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider text-(--muted-foreground)">
                  {row.label}
                </span>

                <span className="text-sm font-semibold text-(--foreground)">
                  {row.value}
                </span>
              </div>
              
            ))}
            
          </div>
        </div>
      </div>
    </div>
  );
}
