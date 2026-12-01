/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ShoppingCart } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetOrdersByStatus } from '../../api/get-orders-by-status';
import type { MonthYearProps, OrdersByStatusItem } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#f59e0b', CONFIRMED: '#3b82f6', SHIPPED: '#06b6d4',
  DELIVERED: '#22c55e', CANCELLED: '#ef4444', REFUNDED: '#94a3b8'
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const OrdersByStatus = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetOrdersByStatus({ queryParamsInput: { month, year } });
  const ordersByStatus: OrdersByStatusItem[] = res?.data?.items ?? [];
  const statusLabel = (s: string) => i18n.t(`dashboard.statusLabels.${s}`, { defaultValue: s });

  return (
    <SectionCard title={i18n.t('dashboard.ordersByStatusTitle')}>
      {ordersByStatus.length === 0 ? (
        <EmptyState icon={<ShoppingCart size={22} />} height={240}
          title={i18n.t('dashboard.noOrdersData')}
          description={i18n.t('dashboard.noOrdersByStatusDesc')} />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={ordersByStatus} barCategoryGap="20%" margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              {ordersByStatus.map((e, i) => (
                <linearGradient key={i} id={`statusGrad${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={STATUS_COLORS[e.status] ?? '#94a3b8'} stopOpacity={1} />
                  <stop offset="100%" stopColor={STATUS_COLORS[e.status] ?? '#94a3b8'} stopOpacity={0.6} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false} opacity={0.6} />
            <XAxis dataKey="status" axisLine={false} tickLine={false}
              tick={{ fontFamily: 'var(--font)', fontSize: 11, fill: 'var(--foreground)', fontWeight: 500 }}
              tickFormatter={statusLabel} />
            <YAxis axisLine={false} tickLine={false} width={28}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE}
              itemStyle={{ color: 'var(--foreground)' }}
              labelStyle={{ color: 'var(--muted-foreground)', fontWeight: 600 }}
              cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
              formatter={(v: number) => [i18n.t('dashboard.ordersUnit', { count: v }), '']}
              labelFormatter={statusLabel} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {ordersByStatus.map((_, i) => <Cell key={i} fill={`url(#statusGrad${i})`} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </SectionCard>
  );
};
