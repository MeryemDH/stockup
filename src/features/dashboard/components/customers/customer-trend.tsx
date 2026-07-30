/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { RefreshCw } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';

import { useGetCustomerTrend } from '../../api/get-customer-trend';
import type { CustomerTrendItem, MonthYearProps } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const CustomerTrend = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetCustomerTrend({ queryParamsInput: { month, year } });
  const trend: CustomerTrendItem[] = res?.data?.items ?? [];
  const hasData = trend.some((d) => d.new > 0 || d.returning > 0);

  return (
    <SectionCard title={i18n.t('dashboard.customerEvolution')}>
      {!hasData ? (
        <EmptyState icon={<RefreshCw size={22} />} height={220}
          title={i18n.t('dashboard.noData')}
          description={i18n.t('dashboard.noCustomerEvolutionDesc')} />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={trend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false} opacity={0.6} />
            <XAxis dataKey="date" axisLine={false} tickLine={false} interval={4}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }} />
            <YAxis axisLine={false} tickLine={false} width={24}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }} />
            <Tooltip
              contentStyle={CHART_TOOLTIP_STYLE}
              itemStyle={{ color: 'var(--foreground)' }}
              labelStyle={{ color: 'var(--muted-foreground)', fontWeight: 600, marginBottom: 4 }}
              cursor={{ stroke: 'var(--border)', strokeWidth: 1, strokeDasharray: '4 2' }}
              formatter={(v: number, key: string) => [
                v,
                key === 'new' ? i18n.t('dashboard.newLabel') : i18n.t('dashboard.returningLabel'),
              ]}
            />
            <Legend
              wrapperStyle={{ fontFamily: 'var(--font)', fontSize: '11px', paddingTop: 8 }}
              formatter={(v) => v === 'new' ? i18n.t('dashboard.newLabel') : i18n.t('dashboard.returningLabel')}
            />
            <Area type="monotone" dataKey="returning" stroke="#3b82f6" strokeWidth={2}
              fill="url(#retGrad)" dot={false}
              activeDot={{ r: 5, fill: '#3b82f6', stroke: 'var(--card)', strokeWidth: 2 }} />
            <Area type="monotone" dataKey="new" stroke="#22c55e" strokeWidth={2}
              fill="url(#newGrad)" dot={false}
              activeDot={{ r: 5, fill: '#22c55e', stroke: 'var(--card)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </SectionCard>
  );
};
