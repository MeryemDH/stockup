import { useTranslation } from 'react-i18next';
import { Tag } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '../shared/empty-state';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { useGetPromoStats } from '../../api/get-promo-stats';

const PROMO_COLORS = ['#f97316', '#3b82f6', '#a855f7', '#f59e0b'];

type Props = { month: number; year: number };

export const PromoTable = ({ month, year }: Props) => {
  const { i18n } = useTranslation();
  const { data } = useGetPromoStats({ queryParamsInput: { month, year } });
  const promos = data?.data.items ?? [];

  const maxUsage   = promos.length > 0 ? Math.max(...promos.map(p => p.usageCount)) : 1;
  const maxRevenue = promos.length > 0 ? Math.max(...promos.map(p => p.revenue)) : 1;

  const headers = [
    i18n.t('dashboard.promoHeaders.promotion'),
    i18n.t('dashboard.promoHeaders.type'),
    i18n.t('dashboard.promoHeaders.usage'),
    i18n.t('dashboard.promoHeaders.revenue'),
    i18n.t('dashboard.promoHeaders.basketImpact')
  ];

  return (
    <SectionCard title={i18n.t('dashboard.promoPerformance')} noPadding>
      <div style={{
        display: 'grid', gridTemplateColumns: '2.5fr 0.8fr 1fr 1.2fr 1fr',
        padding: '10px 20px', borderBottom: '1px solid var(--border)',
        background: 'var(--muted)'
      }}>
        {headers.map((h, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font)', fontWeight: 700, fontSize: '10px',
            color: 'var(--muted-foreground)', textTransform: 'uppercase',
            letterSpacing: '0.6px', textAlign: i > 0 ? 'right' : 'left'
          }}>
            {h}
          </span>
        ))}
      </div>

      {promos.length === 0 ? (
        <EmptyState icon={<Tag size={22} />}
          title={i18n.t('dashboard.noPromotions')}
          description={i18n.t('dashboard.noPromotionsDesc')} />
      ) : promos.map((p, i) => {
        const color = PROMO_COLORS[i % 4];
        return (
          <div
            key={p.id}
            style={{
              display: 'grid', gridTemplateColumns: '2.5fr 0.8fr 1fr 1.2fr 1fr',
              padding: '14px 20px 14px 0', alignItems: 'center',
              borderBottom: i < promos.length - 1 ? '1px solid var(--border)' : 'none',
              borderLeft: `3px solid ${color}`, transition: 'background 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--muted)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Tag size={14} style={{ color }} />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', color: 'var(--foreground)', margin: 0 }}>
                  {p.name}
                </p>
                <span style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: '11px', color }}>
                  −{p.type === 'PERCENTAGE' ? `${p.discountValue}%` : `${p.discountValue} TND`}
                </span>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{
                display: 'inline-block', padding: '3px 9px', borderRadius: 9999,
                background: p.type === 'PERCENTAGE' ? `${color}18` : 'var(--muted)',
                border: `1px solid ${p.type === 'PERCENTAGE' ? color + '40' : 'var(--border)'}`,
                fontFamily: 'var(--font)', fontWeight: 700, fontSize: '10px', color
              }}>
                {p.type === 'PERCENTAGE' ? `−${p.discountValue}%` : i18n.t('dashboard.fixedDiscount')}
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '14px', color }}>
                {p.usageCount}
              </span>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '11px', color: 'var(--muted-foreground)', margin: '2px 0 0' }}>
                {i18n.t('dashboard.ofMax', { pct: Math.round((p.usageCount / maxUsage) * 100) })}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '14px', color: '#22c55e' }}>
                {formatCurrency(p.revenue)}
              </span>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '11px', color: 'var(--muted-foreground)', margin: '2px 0 0' }}>
                {i18n.t('dashboard.ofTotal', { pct: Math.round((p.revenue / maxRevenue) * 100) })}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{
                display: 'inline-block', padding: '3px 10px', borderRadius: 9999,
                background: p.avgBasketImpact >= 0 ? '#22c55e18' : '#ef444418',
                border: `1px solid ${p.avgBasketImpact >= 0 ? '#22c55e40' : '#ef444440'}`,
                fontFamily: 'var(--font)', fontWeight: 700, fontSize: '11px',
                color: p.avgBasketImpact >= 0 ? '#22c55e' : '#ef4444'
              }}>
                {p.avgBasketImpact >= 0 ? '+' : ''}{p.avgBasketImpact.toFixed(1)}%
              </span>
            </div>
          </div>
        );
      })}
    </SectionCard>
  );
};
