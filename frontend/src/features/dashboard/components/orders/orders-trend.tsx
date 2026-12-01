/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShoppingCart } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetOrdersTrend } from '../../api/get-orders-trend';
import type { MonthYearProps, OrdersTrendItem } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const OrdersTrend = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetOrdersTrend({ queryParamsInput: { month, year } });
  const trend: OrdersTrendItem[] = res?.data?.items ?? [];
  const hasOrders = trend.some((d) => d.orders > 0);

  return (
    <SectionCard title={i18n.t('dashboard.ordersEvolution')}>
      {!hasOrders ? (
        <EmptyState icon={<ShoppingCart size={22} />} height={260}
          title={i18n.t('dashboard.noOrdersData')}
          description={i18n.t('dashboard.noOrdersDataDesc')} />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={trend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="orderGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(33 100% 47%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(33 100% 47%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false} opacity={0.6} />
            <XAxis dataKey="date" axisLine={false} tickLine={false} interval={4}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }} />
            <YAxis axisLine={false} tickLine={false} width={28}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE}
              itemStyle={{ color: 'var(--foreground)' }}
              cursor={{ stroke: 'var(--border)', strokeWidth: 1, strokeDasharray: '4 2' }}
              formatter={(v: number) => [i18n.t('dashboard.ordersUnit', { count: v }), '']}
              labelStyle={{ color: 'var(--muted-foreground)', fontWeight: 600, marginBottom: 4 }} />
            <Area type="monotone" dataKey="orders" stroke="var(--primary)" strokeWidth={2.5}
              fill="url(#orderGrad)" dot={false}
              activeDot={{ r: 6, fill: 'var(--primary)', stroke: 'var(--card)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </SectionCard>
  );
};
