/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { Package } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { useGetTopProducts } from '../../api/get-top-products';
import type { MonthYearProps } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const RANK_COLORS = [
  { bg: '#fef3c7', color: '#d97706', border: '#fcd34d' },
  { bg: '#f1f5f9', color: '#64748b', border: '#cbd5e1' },
  { bg: '#fff1e6', color: '#b45309', border: '#fddcb4' }
];

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const TopProducts = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data } = useGetTopProducts({ month, year });
  const topProducts = data?.data.items ?? [];

  return (
    <SectionCard title={i18n.t('dashboard.topProductsTitle')} stretch>
      {topProducts.length === 0 ? (
        <EmptyState icon={<Package size={22} />}
          title={i18n.t('dashboard.noTopProducts')}
          description={i18n.t('dashboard.noTopProductsDesc')} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, flex: 1, minHeight: 0, overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: 'var(--border) transparent' }}>
          {topProducts.map((p, i) => {
            const pct = (p.sales / (topProducts[0]?.sales ?? 1)) * 100;
            const rank = RANK_COLORS[i] ?? null;
            return (
              <div
                key={p.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '12px 4px',
                  borderBottom: i < topProducts.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background 0.15s', borderRadius: 6
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--muted)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: 9999, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: rank ? rank.bg : 'var(--muted)',
                  border: `1.5px solid ${rank ? rank.border : 'var(--border)'}`,
                  fontFamily: 'var(--font)', fontWeight: 800, fontSize: '12px',
                  color: rank ? rank.color : 'var(--muted-foreground)'
                }}>
                  {i + 1}
                </div>

                <div style={{
                  width: 40, height: 40, borderRadius: 8, flexShrink: 0,
                  background: 'var(--muted)', overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid var(--border)'
                }}>
                  {p.imageUrl
                    ? <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <Package size={16} className="text-(--muted-foreground)" />
                  }
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px',
                    color: 'var(--foreground)', margin: '0 0 7px',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {p.name}
                  </p>
                  <div style={{ height: 5, borderRadius: 9999, background: 'var(--muted)', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${pct}%`, borderRadius: 9999,
                      background: rank
                        ? `linear-gradient(90deg, ${rank.color}88, ${rank.color})`
                        : 'linear-gradient(90deg, var(--primary), var(--primary))',
                      transition: 'width 0.6s ease'
                    }} />
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '14px', color: 'var(--foreground)', display: 'block' }}>
                    {i18n.t('dashboard.salesCount', { count: p.sales })}
                  </span>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '11px', color: 'var(--muted-foreground)' }}>
                    {formatCurrency(p.revenue)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </SectionCard>
  );
};
