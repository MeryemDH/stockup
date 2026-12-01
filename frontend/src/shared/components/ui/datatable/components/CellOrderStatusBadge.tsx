/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { OrderStatus } from '@shared/types/enum';
import { Badge } from '../..';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */
const statusStyles: Record<
  OrderStatus,
  { bg: string; color: string; border: string }
> = {
  [OrderStatus.PENDING]: {
    bg: 'rgba(245,158,11,0.15)',
    color: '#F59E0B',
    border: 'rgba(245,158,11,0.25)'
  },
  [OrderStatus.CONFIRMED]: {
    bg: 'rgba(59,130,246,0.15)',
    color: '#60A5FA',
    border: 'rgba(59,130,246,0.25)'
  },
  [OrderStatus.SHIPPED]: {
    bg: 'rgba(139,92,246,0.15)',
    color: '#A78BFA',
    border: 'rgba(139,92,246,0.25)'
  },
  [OrderStatus.DELIVERED]: {
    bg: 'rgba(34,197,94,0.15)',
    color: '#4ADE80',
    border: 'rgba(34,197,94,0.25)'
  },
  [OrderStatus.CANCELLED]: {
    bg: 'rgba(239,68,68,0.15)',
    color: '#F87171',
    border: 'rgba(239,68,68,0.25)'
  },
  [OrderStatus.REFUNDED]: {
    bg: 'rgba(156,163,175,0.15)',
    color: '#9CA3AF',
    border: 'rgba(156,163,175,0.25)'
  }
};

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */

type OrderStatusBadgeProps ={
  status: OrderStatus;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const { i18n } = useTranslation();
  const s = statusStyles[status] || statusStyles[OrderStatus.PENDING];
/********************************* RENDERING ******************************* */
  return (
    <Badge
      className={`rounded-full text-[11px] font-bold px-3 border ${className || ''}`}
      style={{ background: s.bg, color: s.color, borderColor: s.border }}
    >
      {i18n.t(`orders.${status.toLowerCase()}`)}
    </Badge>
  );
}
