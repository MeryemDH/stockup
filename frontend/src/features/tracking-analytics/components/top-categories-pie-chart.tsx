/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tag } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTopCategories } from '../hooks/useAnalytics';
import { CHART_COLORS } from '../constants/tracking-analytics';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function TopCategoriesBubbles({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const { data, isLoading } = useTopCategories({ date });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalClicks = data.reduce((acc, c) => acc + c.clicks, 0);

  const chartData = data.map((cat) => ({
    name: cat.categoryName,
    value: cat.clicks,
  }));

  const active = activeIndex !== null ? chartData[activeIndex] : null;

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 16px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--background)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Tag size={16} style={{ color: 'var(--primary)' }} />
          <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 14, color: 'var(--foreground)' }}>
            {i18n.t('tracking.analytics.topCategories')}
          </span>
        </div>
        <span style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)' }}>
          {data.length} {i18n.t('tracking.analytics.categories')}
        </span>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', height: 300, ...(data.length === 0 && !isLoading ? { alignItems: 'center', justifyContent: 'center' } : {}) }}>

        {/* Empty state */}
        {!isLoading && data.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, flex: 1 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Tag size={20} style={{ color: 'var(--muted-foreground)' }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>{i18n.t('tracking.analytics.noData')}</p>
              <p style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)', margin: '4px 0 0', opacity: 0.7 }}>{i18n.t('tracking.analytics.noDataDesc')}</p>
            </div>
          </div>
        )}

        {/* Donut chart */}
        {(isLoading || data.length > 0) && <div style={{ position: 'relative', width: 260, flexShrink: 0 }}>
          {isLoading ? (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 180, height: 180, borderRadius: '50%', background: 'var(--muted)' }} />
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={72}
                    outerRadius={108}
                    paddingAngle={2}
                    dataKey="value"
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {chartData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={CHART_COLORS[i % CHART_COLORS.length]}
                        stroke="transparent"
                        opacity={activeIndex === null || activeIndex === i ? 1 : 0.35}
                        style={{ cursor: 'pointer', transition: 'opacity 0.2s' }}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Centre du donut */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  pointerEvents: 'none',
                  width: 120,
                }}
              >
                {active ? (
                  <>
                    <p style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: 20, color: CHART_COLORS[activeIndex! % CHART_COLORS.length], margin: 0, lineHeight: 1 }}>
                      {active.value.toLocaleString()}
                    </p>
                    <p style={{ fontFamily: 'var(--font)', fontSize: 10, color: 'var(--muted-foreground)', margin: '4px 0 0', lineHeight: 1.3, wordBreak: 'break-word' }}>
                      {active.name}
                    </p>
                  </>
                ) : (
                  <>
                    <p style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: 20, color: 'var(--foreground)', margin: 0, lineHeight: 1 }}>
                      {totalClicks.toLocaleString()}
                    </p>
                    <p style={{ fontFamily: 'var(--font)', fontSize: 10, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>
                      {i18n.t('tracking.analytics.clicks')}
                    </p>
                  </>
                )}
              </div>
            </>
          )}
        </div>}

        {/* Liste des catégories */}
        {(isLoading || data.length > 0) && <div
          style={{
            flex: 1,
            overflowY: 'auto',
            scrollbarWidth: 'thin',
            padding: '12px 16px 12px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--muted)', flexShrink: 0 }} />
                  <div style={{ flex: 1, height: 11, borderRadius: 4, background: 'var(--muted)' }} />
                  <div style={{ width: 30, height: 11, borderRadius: 4, background: 'var(--muted)' }} />
                </div>
              ))
            : chartData.map((item, i) => {
                const pct = totalClicks > 0 ? ((item.value / totalClicks) * 100).toFixed(1) : '0';
                const isActive = activeIndex === i;
                return (
                  <div
                    key={item.name}
                    onMouseEnter={() => setActiveIndex(i)}
                    onMouseLeave={() => setActiveIndex(null)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 8px',
                      borderRadius: 'var(--radius)',
                      background: isActive ? 'var(--accent)' : 'transparent',
                      cursor: 'default',
                      transition: 'background 0.15s',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: CHART_COLORS[i % CHART_COLORS.length],
                        flexShrink: 0,
                        transition: 'transform 0.15s',
                        transform: isActive ? 'scale(1.4)' : 'scale(1)',
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font)',
                        fontSize: 12,
                        fontWeight: isActive ? 700 : 500,
                        color: 'var(--foreground)',
                        flex: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.name}
                    </span>
                    <span style={{ fontFamily: 'var(--font)', fontSize: 11, fontWeight: 700, color: CHART_COLORS[i % CHART_COLORS.length], flexShrink: 0 }}>
                      {item.value.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: 'var(--font)', fontSize: 10, color: 'var(--muted-foreground)', flexShrink: 0, width: 36, textAlign: 'right' }}>
                      {pct}%
                    </span>
                  </div>
                );
              })}
        </div>}
      </div>
    </div>
  );
}
