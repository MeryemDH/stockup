/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from 'recharts';
import { ShoppingBag } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetCategorySales } from '../../api/get-category-sales';
import type { CategorySalesItem, MonthYearProps } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const DONUT_COLORS = ['#f97316', '#3b82f6', '#a855f7', '#f59e0b', '#94a3b8'];

/* -------------------------------------------------------------------------- */
/*                                 Renderers                                  */
/* -------------------------------------------------------------------------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius - 8} outerRadius={outerRadius + 8}
        startAngle={startAngle} endAngle={endAngle} fill={fill} stroke="none" opacity={0.12} />
      <Sector cx={cx} cy={cy} innerRadius={innerRadius - 5} outerRadius={outerRadius + 5}
        startAngle={startAngle} endAngle={endAngle} fill={fill} stroke="none" opacity={0.22} />
      <Sector cx={cx} cy={cy} innerRadius={innerRadius - 2} outerRadius={outerRadius + 6}
        startAngle={startAngle} endAngle={endAngle} fill={fill} stroke="none" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const CategorySales = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetCategorySales({ queryParamsInput: { month, year } });
  const categorySales: CategorySalesItem[] = res?.data?.items ?? [];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxCatPct = categorySales.length > 0 ? Math.max(...categorySales.map((c) => c.percentage)) : 1;

  return (
    <SectionCard title={i18n.t('dashboard.categorySales')}>
      {categorySales.length === 0 ? (
        <EmptyState icon={<ShoppingBag size={22} />} height={240}
          title={i18n.t('dashboard.noCatSales')}
          description={i18n.t('dashboard.noCatSalesDesc')} />
      ) : (
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 190, height: 190, flexShrink: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  {categorySales.map((_: CategorySalesItem, i: number) => (
                    <filter key={i} id={`glow${i}`}>
                      <feDropShadow dx="0" dy="0" stdDeviation="3"
                        floodColor={DONUT_COLORS[i % 5]} floodOpacity="0.4" />
                    </filter>
                  ))}
                </defs>
                <Pie data={categorySales} cx="50%" cy="50%"
                  innerRadius={62} outerRadius={80} dataKey="percentage"
                  paddingAngle={3} strokeWidth={0}
                  isAnimationActive animationBegin={0} animationDuration={900}
                  activeIndex={activeIndex ?? undefined}
                  activeShape={renderActiveShape}
                  onMouseEnter={(_: CategorySalesItem, index: number) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {categorySales.map((_: CategorySalesItem, i: number) => (
                    <Cell key={i} fill={DONUT_COLORS[i % 5]} stroke="none"
                      opacity={activeIndex === null || activeIndex === i ? 1 : 0.35}
                      style={{ transition: 'opacity 0.2s' }} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'none', transition: 'all 0.15s ease'
            }}>
              {activeIndex !== null ? (
                <>
                  <span style={{
                    fontFamily: 'var(--font)', fontWeight: 900, fontSize: '22px',
                    lineHeight: 1, color: DONUT_COLORS[activeIndex % 5],
                    letterSpacing: '-1px', transition: 'color 0.15s'
                  }}>
                    {categorySales[activeIndex]?.percentage}%
                  </span>
                  <span style={{
                    fontFamily: 'var(--font)', fontSize: '10px', fontWeight: 600,
                    color: 'var(--foreground)', marginTop: '4px', textAlign: 'center',
                    maxWidth: '80px', lineHeight: 1.3,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {categorySales[activeIndex]?.name}
                  </span>
                </>
              ) : (
                <>
                  <span style={{
                    fontFamily: 'var(--font)', fontWeight: 900, fontSize: '24px',
                    lineHeight: 1, color: 'var(--foreground)', letterSpacing: '-1px'
                  }}>
                    {categorySales.length}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font)', fontSize: '10px',
                    color: 'var(--muted-foreground)', marginTop: '3px',
                    letterSpacing: '0.5px', textTransform: 'uppercase'
                  }}>
                    {i18n.t('dashboard.categoriesLabel')}
                  </span>
                </>
              )}
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {categorySales.map((c: CategorySalesItem, i: number) => {
              const barWidth = Math.round((c.percentage / maxCatPct) * 100);
              const color = DONUT_COLORS[i % 5];
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <div style={{
                        width: 8, height: 8, borderRadius: '3px',
                        background: color, flexShrink: 0, boxShadow: `0 0 6px ${color}80`
                      }} />
                      <span style={{
                        fontFamily: 'var(--font)', fontSize: '11px',
                        color: 'var(--foreground)', fontWeight: 500,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 100
                      }}>
                        {c.name}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: '12px', color }}>
                      {c.percentage}%
                    </span>
                  </div>
                  <div style={{ height: 4, borderRadius: 9999, background: `${color}20`, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${barWidth}%`,
                      background: `linear-gradient(90deg, ${color}66, ${color})`,
                      borderRadius: 9999, transition: 'width 0.8s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </SectionCard>
  );
};
