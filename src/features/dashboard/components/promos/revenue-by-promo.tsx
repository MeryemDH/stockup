import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart2 } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '../shared/empty-state';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { mockPromoStats } from '../../dashboard-mock';

const PROMO_COLORS = ['#f97316', '#3b82f6', '#a855f7', '#f59e0b'];

const TOOLTIP_STYLE = {
  background: 'var(--card)', border: '1px solid var(--border)',
  borderRadius: 'var(--radius)', fontFamily: 'var(--font)',
  fontSize: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', padding: '10px 14px'
} as const;

export const RevenueByPromo = () => {
  const { i18n } = useTranslation();
  const promos = useMemo(mockPromoStats, []);

  return (
    <SectionCard title={i18n.t('dashboard.revenueByPromoTitle')}>
      {promos.length === 0 ? (
        <EmptyState icon={<BarChart2 size={22} />} height={260}
          title={i18n.t('dashboard.noPromoData')}
          description={i18n.t('dashboard.noPromoRevDataDesc')} />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={promos} margin={{ top: 8, right: 16, left: 0, bottom: 8 }} barCategoryGap="30%">
            <defs>
              {promos.map((_, i) => (
                <linearGradient key={i} id={`caGrad${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={PROMO_COLORS[i % 4]} stopOpacity={1} />
                  <stop offset="100%" stopColor={PROMO_COLORS[i % 4]} stopOpacity={0.65} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false} opacity={0.6} />
            <XAxis dataKey="name" axisLine={false} tickLine={false}
              tick={{ fontFamily: 'var(--font)', fontSize: 11, fill: 'var(--foreground)', fontWeight: 500 }} />
            <YAxis axisLine={false} tickLine={false} width={40}
              tick={{ fontFamily: 'var(--font)', fontSize: 10, fill: 'var(--muted-foreground)' }}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip contentStyle={TOOLTIP_STYLE}
              cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
              formatter={(v: number) => [formatCurrency(v), i18n.t('dashboard.revenueTooltipLabel')]} />
            <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
              {promos.map((_, i) => <Cell key={i} fill={`url(#caGrad${i})`} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </SectionCard>
  );
};
