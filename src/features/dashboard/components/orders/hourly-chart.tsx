/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Clock } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetOrdersRushHours } from '../../api/get-orders-rush-hours';
import type { MonthYearProps, OrdersRushHoursItem } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const HourlyChart = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetOrdersRushHours({ queryParamsInput: { month, year } });
  const hourly: OrdersRushHoursItem[] = res?.data?.items ?? [];
  const maxOrders = hourly.length > 0 ? Math.max(...hourly.map((d) => d.orders)) : 1;
  const hasData = hourly.some((d) => d.orders > 0);

  return (
    <SectionCard title={i18n.t('dashboard.hourlyDistribution')}>
      {!hasData ? (
        <EmptyState icon={<Clock size={22} />} height={200}
          title={i18n.t('dashboard.noData')}
          description={i18n.t('dashboard.noHourlyDataDesc')} />
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={hourly} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barSize={14}>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false} opacity={0.6} />
            <XAxis dataKey="hour" axisLine={false} tickLine={false} interval={2}
              tick={{ fontFamily: 'var(--font)', fontSize: 9, fill: 'var(--muted-foreground)' }} />
            <YAxis axisLine={false} tickLine={false} width={24}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE}
              itemStyle={{ color: 'var(--foreground)' }}
              cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
              formatter={(v: number) => [i18n.t('dashboard.ordersUnit', { count: v }), '']}
              labelStyle={{ color: 'var(--muted-foreground)', fontWeight: 600, marginBottom: 4 }} />
            <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
              {hourly.map((d, i) => {
                const intensity = maxOrders > 0 ? d.orders / maxOrders : 0;
                return <Cell key={i} fill={`rgba(249,115,22,${(0.25 + intensity * 0.75).toFixed(2)})`} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </SectionCard>
  );
};
