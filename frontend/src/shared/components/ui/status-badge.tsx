/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
//import { OrderStatus } from '@/shared/enums/OrderStatus.enum';
import { Badge } from './badge';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type StatusType = 'ACTIVE' | 'INACTIVE';

const statusStyles: Record<
  StatusType,
  { bg: string; color: string; border: string }
> = {
  ACTIVE: {
    bg: 'rgba(240,140,0,0.15)',
    color: '#F08C00',
    border: 'rgba(240,140,0,0.25)'
  },
  INACTIVE: {
    bg: 'rgba(156,163,175,0.12)',
    color: '#6B7280',
    border: 'rgba(156,163,175,0.20)'
  }
};

const labelKeys: Record<string, string> = {
  ACTIVE: 'common.active',
  INACTIVE: 'common.inactive'
};

type StatusBadgeProps = {
  status: StatusType;
  className?: string;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { i18n } = useTranslation();
  const s = statusStyles[status];
  const labelKey = labelKeys[status];

  return (
    <Badge
      className={`rounded-full text-[11px] font-bold px-3 border ${className || ''}`}
      style={{ background: s.bg, color: s.color, borderColor: s.border }}
    >
      {i18n.t(labelKey)}
    </Badge>
  );
}
