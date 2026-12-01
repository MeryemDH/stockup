/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { useGetRevenueChart } from '../../api/get-revenue-chart';
import type { MonthYearProps, RevenueChartPoint } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const RevenueChart = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();

  const { data: res } = useGetRevenueChart({ queryParamsInput: { month, year } });
  const revenueData: RevenueChartPoint[] = res?.data?.items ?? [];

  return (
    <SectionCard title={i18n.t('dashboard.revenueEvolution')}>
      {revenueData.length === 0 ? (
        <EmptyState icon={<TrendingUp size={22} />} height={240}
          title={i18n.t('dashboard.noData')}
          description={i18n.t('dashboard.noRevenueData')} />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(33 100% 47%)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="hsl(33 100% 47%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false} opacity={0.6} />
            <XAxis dataKey="date" axisLine={false} tickLine={false}
              tick={{ fontFamily: 'var(--font)', fontSize: 11, fill: 'var(--muted-foreground)' }} />
            <YAxis axisLine={false} tickLine={false}
              tickFormatter={(v: number) =>
                v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`
              }
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }}
              width={40} />
            <Tooltip
              contentStyle={CHART_TOOLTIP_STYLE}
              cursor={{ stroke: 'var(--border)', strokeWidth: 1, strokeDasharray: '4 2' }}
              formatter={(v: number) => [formatCurrency(v), i18n.t('dashboard.revenueLabel')]}
              labelStyle={{ color: 'var(--muted-foreground)', fontWeight: 600, marginBottom: 4 }}
            />
            <Area type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={2.5}
              fill="url(#revGrad)" dot={false}
              activeDot={{ r: 6, fill: 'var(--primary)', stroke: 'var(--card)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </SectionCard>
  );
};
