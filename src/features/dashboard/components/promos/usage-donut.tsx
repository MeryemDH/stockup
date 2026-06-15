import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from 'recharts';
import { BarChart2 } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '../shared/empty-state';
import { mockPromoStats } from '../../dashboard-mock';

const PROMO_COLORS = ['#f97316', '#3b82f6', '#a855f7', '#f59e0b'];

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

export const UsageDonut = () => {
  const { i18n } = useTranslation();
  const promos = useMemo(mockPromoStats, []);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const totalUsage = promos.reduce((s, p) => s + p.usageCount, 0);

  return (
    <SectionCard title={i18n.t('dashboard.usageDistribution')}>
      {promos.length === 0 ? (
        <EmptyState icon={<BarChart2 size={22} />} height={260}
          title={i18n.t('dashboard.noUsageData')}
          description={i18n.t('dashboard.noUsageDataDesc')} />
      ) : (
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', height: 260 }}>
          <div style={{ position: 'relative', width: 200, height: 200, flexShrink: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={promos} dataKey="usageCount"
                  cx="50%" cy="50%" innerRadius={62} outerRadius={82}
                  paddingAngle={3} strokeWidth={0}
                  isAnimationActive animationBegin={0} animationDuration={900}
                  activeIndex={activeIndex ?? undefined}
                  activeShape={renderActiveShape}
                  onMouseEnter={(_, i) => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {promos.map((_, i) => (
                    <Cell key={i} fill={PROMO_COLORS[i % 4]} stroke="none"
                      opacity={activeIndex === null || activeIndex === i ? 1 : 0.3}
                      style={{ transition: 'opacity 0.2s' }} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'
            }}>
              {activeIndex !== null ? (
                <>
                  <span style={{ fontFamily: 'var(--font)', fontWeight: 900, fontSize: '22px', lineHeight: 1, letterSpacing: '-1px', color: PROMO_COLORS[activeIndex % 4] }}>
                    {promos[activeIndex]?.usageCount}
                  </span>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '9px', fontWeight: 600, color: 'var(--muted-foreground)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {i18n.t('dashboard.usagesLabel')}
                  </span>
                </>
              ) : (
                <>
                  <span style={{ fontFamily: 'var(--font)', fontWeight: 900, fontSize: '24px', lineHeight: 1, letterSpacing: '-1px', color: 'var(--foreground)' }}>
                    {totalUsage}
                  </span>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '9px', color: 'var(--muted-foreground)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {i18n.t('dashboard.totalLabel')}
                  </span>
                </>
              )}
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {promos.map((p, i) => {
              const color = PROMO_COLORS[i % 4];
              const pct = Math.round((p.usageCount / totalUsage) * 100);
              const isActive = activeIndex === null || activeIndex === i;
              return (
                <div key={p.id}
                  style={{ opacity: isActive ? 1 : 0.35, transition: 'opacity 0.2s', cursor: 'default' }}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 3, background: color, boxShadow: `0 0 6px ${color}80`, flexShrink: 0 }} />
                      <span style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 500, color: 'var(--foreground)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 140 }}>
                        {p.name}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: '12px', color, flexShrink: 0, marginLeft: 8 }}>
                      {pct}%
                    </span>
                  </div>
                  <div style={{ height: 4, borderRadius: 9999, background: `${color}20`, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${color}60, ${color})`, borderRadius: 9999, transition: 'width 0.7s ease' }} />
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
