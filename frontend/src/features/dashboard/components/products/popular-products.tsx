/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Package, Star } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { useGetPopularProducts } from '../../api/get-popular-products';
import { useIsMobile } from '@shared/hooks/use-is-mobile';
import type { PopularProductItem } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const ACCENTS = ['#f97316', '#3b82f6', '#a855f7', '#22c55e', '#f59e0b', '#06b6d4'];

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const PopularProducts = ({ isCurrentMonth }: { isCurrentMonth: boolean }) => {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetPopularProducts();
  const products: PopularProductItem[] = data?.pages.flatMap((p) => p.data.nodes) ?? [];

  const cols = isMobile ? 2 : 3;
  const fillers = products.length % cols === 0 ? 0 : cols - (products.length % cols);

  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!sentinelRef.current || !hasNextPage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <SectionCard title={i18n.t('dashboard.popularProducts')} stretch>
      {!isCurrentMonth ? (
        <EmptyState icon={<Star size={22} />}
          title="N/A"
          description={i18n.t('dashboard.realtimeOnly')} />
      ) : products.length === 0 ? (
        <EmptyState icon={<Package size={22} />}
          title={i18n.t('dashboard.noPopularProducts')}
          description={i18n.t('dashboard.noPopularProductsDesc')} />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr 1fr 1fr',
          gridAutoRows: isMobile ? '120px' : (products.length >= 6 ? 'calc((100% - 8px) / 2)' : 'auto'),
          gap: 8, flex: 1, minHeight: 0,
          overflowY: 'auto', paddingRight: 2,
          scrollbarWidth: 'thin', scrollbarColor: 'var(--border) transparent',
        }}>
            {products.map((p, i) => {
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <div
                  key={p.id}
                  style={{
                    border: '1px solid var(--border)', borderTop: `3px solid ${accent}`,
                    borderRadius: 'var(--radius)', overflow: 'hidden',
                    background: 'var(--card)', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column',
                    transition: 'box-shadow 0.2s, transform 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = `0 6px 20px ${accent}30`;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{
                    flex: 1, minHeight: 0, background: `${accent}10`,
                    position: 'relative', overflow: 'hidden',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '6px',
                  }}>
                    {p.imageUrl
                      ? <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }} />
                      : <Package size={28} style={{ color: accent, opacity: 0.55 }} />
                    }
                    <div style={{
                      position: 'absolute', top: 6, right: 6,
                      display: 'flex', alignItems: 'center', gap: 3,
                      padding: '2px 6px', borderRadius: 9999,
                      background: accent, boxShadow: `0 2px 6px ${accent}60`,
                    }}>
                      <Star size={8} style={{ color: 'white' }} />
                      <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '8px', color: 'white' }}>
                        {i18n.t('dashboard.popularBadge')}
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '5px 8px 6px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                    <p style={{
                      fontFamily: 'var(--font)', fontWeight: 600, fontSize: '10px',
                      color: 'var(--foreground)', margin: 0,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0,
                    }}>
                      {p.name}
                    </p>
                    <span style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: '11px', color: accent, flexShrink: 0 }}>
                      {formatCurrency(p.price)}
                    </span>
                  </div>
                </div>
              );
            })}
          {Array.from({ length: fillers }).map((_, i) => (
            <div key={`filler-${i}`} style={{ visibility: 'hidden' }} />
          ))}
          <div ref={sentinelRef} style={{ gridColumn: '1 / -1', height: 1 }} />
        </div>
      )}
    </SectionCard>
  );
};
