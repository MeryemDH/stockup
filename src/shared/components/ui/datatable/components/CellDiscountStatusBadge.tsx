/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { DiscountStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */
type CellDiscountStatusBadgeProps = {
  status: DiscountStatus;
  size?: 'sm' | 'md';
};

/* -------------------------------------------------------------------------- */
/*                                constants                                  */
/* -------------------------------------------------------------------------- */

const STATUS_CONFIG: Record<
  DiscountStatus,
  {
    labelKey: string;
    bgToken: string;
    borderToken: string;
    colorToken: string;
    icon: React.ElementType;
  }
> = {
  ACTIVE: {
    labelKey: 'promos.status.ACTIVE',
    bgToken: '--promo-active-bg',
    borderToken: '--promo-active-border',
    colorToken: '--promo-active-color',
    icon: CheckCircle2
  },
  SCHEDULED: {
    labelKey: 'promos.status.SCHEDULED',
    bgToken: '--promo-scheduled-bg',
    borderToken: '--promo-scheduled-border',
    colorToken: '--promo-scheduled-color',
    icon: Clock
  },
  EXPIRED: {
    labelKey: 'promos.status.EXPIRED',
    bgToken: '--promo-expired-bg',
    borderToken: '--promo-expired-border',
    colorToken: '--promo-expired-color',
    icon: AlertCircle
  }
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */

export function CellDiscountStatusBadge({
  status,
  size = 'md'
}: CellDiscountStatusBadgeProps) {
  const { i18n } = useTranslation();
  const config = STATUS_CONFIG[status];
  const IconComp = config.icon;
  const isSm = size === 'sm';
/******************************** RENDERING ******************************* */
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isSm ? '4px' : '5px',
        padding: isSm ? '2px 8px' : '3px 10px',
        borderRadius: '9999px',
        border: `1px solid var(${config.borderToken})`,
        background: `var(${config.bgToken})`,
        color: `var(${config.colorToken})`,
        fontFamily: 'var(--font)',
        fontWeight: 700,
        fontSize: isSm ? '10px' : '11px'
      }}
    >
      <IconComp style={{ width: isSm ? 10 : 12, height: isSm ? 10 : 12 }} />
      {i18n.t(config.labelKey)}
    </span>
  );
}
