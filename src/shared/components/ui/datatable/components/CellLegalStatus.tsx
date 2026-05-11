/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Badge } from '../../badge';
import { UserLegalVerificationStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function CellLegalStatusBadge({
  status
}: {
  status: UserLegalVerificationStatus;
}) {
  const { i18n } = useTranslation();

  const config = {
    [UserLegalVerificationStatus.NOT_SUBMITTED]: {
      icon: i18n.t('customers.notSubmitted'),
      className: 'bg-(--muted) text-(--muted-foreground)'
    },
    [UserLegalVerificationStatus.APPROVED]: {
      icon: i18n.t('customers.approved'),
      className: 'bg-green-500/10 text-green-500'
    },
    [UserLegalVerificationStatus.REJECTED]: {
      icon: i18n.t('customers.rejected'),
      className:
        'bg-(--destructive)/10 text-(--destructive) border-(--destructive)'
    },
    [UserLegalVerificationStatus.PENDING]: {
      icon: i18n.t('customers.pending'),
      className: 'bg-yellow-500/10 text-yellow-500'
    }
  };

  const resolved = status ?? UserLegalVerificationStatus.NOT_SUBMITTED;
  const { icon, className } = config[resolved];

  /* ****************************RENDERING************************************* */
  return (
    <Badge
      className={`rounded-full text-[11px] font-bold px-2.5 border inline-flex items-center gap-1 ${className}`}
    >
      {icon}
    </Badge>
  );
}
