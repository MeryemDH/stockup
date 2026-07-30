/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';
import { BarChart2 } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { useGetStockRotation } from '../../api/get-stock-rotation';
import type { MonthYearProps, StockRotationItem } from '../../types';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const StockRotation = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetStockRotation({
    queryParamsInput: { month, year }
  });
  const rotation: StockRotationItem[] = res?.data?.items ?? [];
  const rotationColor = (d: number): string =>
    d <= 7 ? '#22c55e' : d <= 21 ? '#f59e0b' : '#ef4444';

  const legend = [
    { color: '#22c55e', label: '≤ 7j' },
    { color: '#f59e0b', label: '8–21j' },
    { color: '#ef4444', label: '> 21j' }
  ];

  return (
    <SectionCard
      title={i18n.t('dashboard.stockRotationTitle')}
      action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {legend.map((l) => (
            <div
              key={l.label}
              style={{ display: 'flex', alignItems: 'center', gap: 4 }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: l.color,
                  flexShrink: 0,
                  display: 'inline-block'
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: '11px',
                  color: 'var(--muted-foreground)',
                  fontWeight: 500
                }}
              >
                {l.label}
              </span>
            </div>
          ))}
        </div>
      }
    >
      {rotation.length === 0 ? (
        <EmptyState
          icon={<BarChart2 size={22} />}
          height={300}
          title={i18n.t('dashboard.noData')}
          description={i18n.t('dashboard.noStockRotationDesc')}
        />
      ) : (
        <div
          style={{
            height: 300,
            overflowY: 'auto',
            scrollbarWidth: 'thin',
            scrollbarColor: 'var(--border) transparent'
          }}
        >
          <ResponsiveContainer
            width="100%"
            height={Math.max(300, rotation.length * 44)}
          >
            <BarChart
              data={rotation}
              layout="vertical"
              margin={{ top: 0, right: 56, left: 0, bottom: 0 }}
              barSize={28}
            >
              <defs>
                {rotation.map((r, i) => {
                  const c = rotationColor(r.rotationDays);
                  return (
                    <linearGradient
                      key={i}
                      id={`rotGrad${i}`}
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor={c} stopOpacity={0.4} />
                      <stop offset="100%" stopColor={c} stopOpacity={1} />
                    </linearGradient>
                  );
                })}
              </defs>
              <CartesianGrid
                strokeDasharray="2 4"
                stroke="var(--border)"
                horizontal={false}
                opacity={0.6}
              />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{
                  fontFamily: 'var(--font)',
                  fontSize: 10,
                  fill: 'var(--muted-foreground)'
                }}
                tickFormatter={(v) =>
                  i18n.t('dashboard.daysUnit', { count: v })
                }
              />
              <YAxis
                type="category"
                dataKey="category"
                width={120}
                axisLine={false}
                tickLine={false}
                tick={{
                  fontFamily: 'var(--font)',
                  fontSize: 12,
                  fill: 'var(--foreground)',
                  fontWeight: 600
                }}
              />
              <Tooltip
                contentStyle={CHART_TOOLTIP_STYLE}
                itemStyle={{ color: 'var(--foreground)' }}
                labelStyle={{
                  color: 'var(--muted-foreground)',
                  fontWeight: 600
                }}
                cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
                formatter={(v: number) => [
                  i18n.t('dashboard.rotationTooltip', { count: v }),
                  i18n.t('dashboard.rotationLabel')
                ]}
              />
              <Bar dataKey="rotationDays" radius={[0, 6, 6, 0]}>
                {rotation.map((_, i) => (
                  <Cell key={i} fill={`url(#rotGrad${i})`} />
                ))}
                <LabelList
                  dataKey="rotationDays"
                  position="right"
                  formatter={(v: number) =>
                    i18n.t('dashboard.daysUnit', { count: v })
                  }
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: 12,
                    fontWeight: 700,
                    fill: 'var(--foreground)'
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </SectionCard>
  );
};
