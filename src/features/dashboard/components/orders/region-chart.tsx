/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { ShoppingCart } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetOrdersByRegion } from '../../api/get-orders-by-region';
import type { MonthYearProps, OrdersByRegionItem } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { CHART_TOOLTIP_STYLE } from '../../constants/chart-styles';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const REGION_COLORS = [
  'var(--primary)',
  'var(--info)',
  'hsl(270 70% 60%)',
  'var(--warning)',
  'var(--success)',
  'var(--muted-foreground)'
];

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const RegionChart = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: res } = useGetOrdersByRegion({
    queryParamsInput: { month, year }
  });
  const raw: OrdersByRegionItem[] = res?.data?.items ?? [];

  const regions = [...raw]
    .sort((a, b) => a.orders - b.orders)
    .map((r) => ({ ...r, region: r.region.toUpperCase() }));

  const chartHeight = Math.max(260, regions.length * 40);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [regions.length]);

  return (
    <SectionCard title={i18n.t('dashboard.ordersByRegion')}>
      {regions.length === 0 ? (
        <EmptyState
          icon={<ShoppingCart size={22} />}
          height={260}
          title={i18n.t('dashboard.noData')}
          description={i18n.t('dashboard.noRegionDataDesc')}
        />
      ) : (
        <div
          ref={scrollRef}
          style={{
            maxHeight: 260,
            overflowY: 'auto',
            overflowX: 'hidden'
          }}
        >
          <div style={{ height: chartHeight }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={regions}
                layout="vertical"
                margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
                barSize={20}
              >
                <defs>
                  {regions.map((_, i) => (
                    <linearGradient
                      key={i}
                      id={`regionGrad${i}`}
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop
                        offset="0%"
                        stopColor={REGION_COLORS[i % REGION_COLORS.length]}
                        stopOpacity={0.6}
                      />
                      <stop
                        offset="100%"
                        stopColor={REGION_COLORS[i % REGION_COLORS.length]}
                        stopOpacity={1}
                      />
                    </linearGradient>
                  ))}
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
                />
                <YAxis
                  type="category"
                  dataKey="region"
                  width={90}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontFamily: 'var(--font)',
                    fontSize: 11,
                    fill: 'var(--foreground)',
                    fontWeight: 500
                  }}
                />
                <Tooltip
                  contentStyle={CHART_TOOLTIP_STYLE}
                  itemStyle={{ color: 'var(--foreground)' }}
                  labelStyle={{ color: 'var(--muted-foreground)', fontWeight: 600 }}
                  cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
                  formatter={(v: number) => [
                    i18n.t('dashboard.ordersUnit', { count: v }),
                    i18n.t('dashboard.kpi.orders')
                  ]}
                />
                <Bar dataKey="orders" radius={[0, 6, 6, 0]} name="orders">
                  {regions.map((_, i) => (
                    <Cell key={i} fill={`url(#regionGrad${i})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </SectionCard>
  );
};
