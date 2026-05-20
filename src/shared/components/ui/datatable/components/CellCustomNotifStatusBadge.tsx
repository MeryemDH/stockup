import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { CustomNotificationStatus } from '@shared/types/enum';
import i18n from '@i18n/index';

type Props = { status: CustomNotificationStatus };

const CONFIG = {
  [CustomNotificationStatus.SCHEDULED]: {
    icon: Clock,
    className: 'bg-(--promo-scheduled-bg) text-(--promo-scheduled-color) border border-(--promo-scheduled-border)'
  },
  [CustomNotificationStatus.SENT]: {
    icon: CheckCircle,
    className: 'bg-(--success)/10 text-(--success) border border-(--promo-active-border)'
  },
  [CustomNotificationStatus.FAILED]: {
    icon: XCircle,
    className: 'bg-(--destructive)/10 text-(--destructive) border border-(--destructive-border)'
  }
};

export function CellCustomNotifStatusBadge({ status }: Props) {
  const { icon: Icon, className } = CONFIG[status] ?? CONFIG[CustomNotificationStatus.FAILED];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${className}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {i18n.t(`customNotifications.status.${status}`)}
    </span>
  );
}
