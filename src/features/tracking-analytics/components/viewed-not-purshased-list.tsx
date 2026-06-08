/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Package } from 'lucide-react';
import { useGetViewedNotPurchasedProducts } from '../api/get-viewed-not-purchased-products';
import type { ViewedNotPurchasedItem, RawViewedNotPurchasedNode } from '../types';
import { LIMIT } from '@shared/constants/page-sizes';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function ViewedNotPurchasedList({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [allItems, setAllItems] = useState<ViewedNotPurchasedItem[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const processed = useRef(new Set<string>());

  const { data: rawData, isFetching } = useGetViewedNotPurchasedProducts({
    queryParamsInput: { limit: LIMIT, cursor, date },
  });

  useEffect(() => {
    if (!rawData) return;
    const key = cursor ?? '__first__';
    if (processed.current.has(key)) return;
    processed.current.add(key);
    setAllItems((prev) => [
      ...prev,
      ...rawData.data.nodes.map((n: RawViewedNotPurchasedNode) => ({
        productId: n.product_id,
        name: n.product_name,
        views: n.views,
        addedToCart: n.add_to_cart_count,
        purchases: n.purchases,
        conversionRate: n.conversion_rate,
      })),
    ]);
    setHasMore(rawData.data.pageInfo.hasNextPage);
  }, [rawData, cursor]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop - clientHeight < 60 && hasMore && !isFetching) {
      const next = rawData?.data.pageInfo.nextCursor ?? undefined;
      if (next) setCursor(next);
    }
  };

  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)',background: 'var(--background)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={15} style={{ color: 'var(--warning)' }} />
          <h3 style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 14, color: 'var(--foreground)', margin: 0 }}>
            {i18n.t('tracking.analytics.viewedNotPurchased')}
          </h3>
        </div>
        <span style={{ fontFamily: 'var(--font)', fontSize: 11, fontWeight: 600, color: 'var(--muted-foreground)', borderRadius: 9999, padding: '2px 8px' }}>
          {allItems.length} {i18n.t('tracking.analytics.products')}
        </span>
      </div>

      {/* Scrollable list */}
      <div onScroll={handleScroll} style={{ maxHeight: 400, overflowY: 'auto', scrollbarWidth: 'thin' }}>
        {allItems.length === 0 && isFetching
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: 'var(--radius)', background: 'var(--muted)', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ height: 11, borderRadius: 4, background: 'var(--muted)', width: '55%' }} />
                  <div style={{ height: 9, borderRadius: 4, background: 'var(--muted)', width: '35%', marginTop: 6 }} />
                </div>
                <div style={{ width: 40, height: 22, borderRadius: 9999, background: 'var(--muted)' }} />
              </div>
            ))
          : allItems.length === 0
            ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', gap: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertTriangle size={20} style={{ color: 'var(--muted-foreground)' }} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>{i18n.t('tracking.analytics.noData')}</p>
                  <p style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)', margin: '4px 0 0', opacity: 0.7 }}>{i18n.t('tracking.analytics.noDataDesc')}</p>
                </div>
              </div>
            )
          : allItems.map((p, i) => (
              <div
                key={`${p.productId}-${i}`}
                style={{
                  padding: '10px 16px',
                  borderBottom: i < allItems.length - 1 ? '1px solid var(--border)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{ width: 30, height: 30, borderRadius: 'var(--radius)', background: 'var(--muted)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={13} style={{ color: 'var(--muted-foreground)' }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 12, color: 'var(--foreground)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.name}
                  </p>
                  <span style={{ fontFamily: 'var(--font)', fontSize: 10, color: 'var(--muted-foreground)' }}>
                    {p.views} {i18n.t('tracking.analytics.views')} · {p.addedToCart} {i18n.t('tracking.analytics.addedToCart')}
                  </span>
                </div>

                <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 11, padding: '2px 8px', borderRadius: 9999, background: 'hsla(38 92% 50% / 0.12)', border: '1px solid hsla(38 92% 50% / 0.25)', color: 'var(--warning)', flexShrink: 0 }}>
                  {p.views > 0 ? `${((p.addedToCart / p.views) * 100).toFixed(0)}%` : '0%'}
                </span>
              </div>
            ))}

        {isFetching && allItems.length > 0 && (
          <div style={{ padding: '10px', textAlign: 'center', fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)' }}>
            {i18n.t('common.loading')}…
          </div>
        )}
      </div>
    </div>
  );
}
