/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, ShoppingBag, ShoppingCart, Package } from 'lucide-react';
import { useGetTopViewedProducts } from '../api/get-top-viewed-products';
import { useGetTopAddedToCartProducts } from '../api/get-top-added-to-cart-products';
import { useGetTopPurchasedProducts } from '../api/get-top-purchased-products';
import type {
  ProductRankingItem,
  RawTopViewedProductNode,
  RawTopAddedToCartProductNode,
  RawTopPurchasedProductNode
} from '../types';
import { LIMIT } from '@shared/constants/page-sizes';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function ProductRankingTabs({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState<'viewed' | 'cart' | 'purchased'>(
    'viewed'
  );

  /* ── Viewed state ─────────────────────────────────────────────────────── */
  const [viewedCursor, setViewedCursor] = useState<string | undefined>(
    undefined
  );
  const [viewedItems, setViewedItems] = useState<ProductRankingItem[]>([]);
  const [viewedHasMore, setViewedHasMore] = useState(true);
  const viewedProcessed = useRef(new Set<string>());

  /* ── Cart state ───────────────────────────────────────────────────────── */
  const [cartCursor, setCartCursor] = useState<string | undefined>(undefined);
  const [cartItems, setCartItems] = useState<ProductRankingItem[]>([]);
  const [cartHasMore, setCartHasMore] = useState(true);
  const cartProcessed = useRef(new Set<string>());

  /* ── Purchased state ──────────────────────────────────────────────────── */
  const [purchasedCursor, setPurchasedCursor] = useState<string | undefined>(
    undefined
  );
  const [purchasedItems, setPurchasedItems] = useState<ProductRankingItem[]>(
    []
  );
  const [purchasedHasMore, setPurchasedHasMore] = useState(true);
  const purchasedProcessed = useRef(new Set<string>());

  /* ── API hooks ────────────────────────────────────────────────────────── */
  const { data: viewedData, isFetching: viewedFetching } =
    useGetTopViewedProducts({
      queryParamsInput: { limit: LIMIT, cursor: viewedCursor, date }
    });
  const { data: cartData, isFetching: cartFetching } =
    useGetTopAddedToCartProducts({
      queryParamsInput: { limit: LIMIT, cursor: cartCursor, date }
    });
  const { data: purchasedData, isFetching: purchasedFetching } =
    useGetTopPurchasedProducts({
      queryParamsInput: { limit: LIMIT, cursor: purchasedCursor, date }
    });

  /* ── Accumulate effects ───────────────────────────────────────────────── */
  useEffect(() => {
    if (!viewedData) return;
    const key = viewedCursor ?? '__first__';
    if (viewedProcessed.current.has(key)) return;
    viewedProcessed.current.add(key);
    setViewedItems((prev) => [
      ...prev,
      ...viewedData.data.nodes.map((n: RawTopViewedProductNode) => ({
        productId: n.product_id,
        name: n.product_name,
        count: n.views
      }))
    ]);
    setViewedHasMore(viewedData.data.pageInfo.hasNextPage);
  }, [viewedData, viewedCursor]);

  useEffect(() => {
    if (!cartData) return;
    const key = cartCursor ?? '__first__';
    if (cartProcessed.current.has(key)) return;
    cartProcessed.current.add(key);
    setCartItems((prev) => [
      ...prev,
      ...cartData.data.nodes.map((n: RawTopAddedToCartProductNode) => ({
        productId: n.product_id,
        name: n.product_name,
        count: n.add_to_cart_count
      }))
    ]);
    setCartHasMore(cartData.data.pageInfo.hasNextPage);
  }, [cartData, cartCursor]);

  useEffect(() => {
    if (!purchasedData) return;
    const key = purchasedCursor ?? '__first__';
    if (purchasedProcessed.current.has(key)) return;
    purchasedProcessed.current.add(key);
    setPurchasedItems((prev) => [
      ...prev,
      ...purchasedData.data.nodes.map((n: RawTopPurchasedProductNode) => ({
        productId: n.product_id,
        name: n.product_name,
        count: n.purchase_count
      }))
    ]);
    setPurchasedHasMore(purchasedData.data.pageInfo.hasNextPage);
  }, [purchasedData, purchasedCursor]);

  /* ── Derived per-active-tab values ───────────────────────────────────── */
  const currentItems =
    activeTab === 'viewed'
      ? viewedItems
      : activeTab === 'cart'
        ? cartItems
        : purchasedItems;

  const isFetching =
    activeTab === 'viewed'
      ? viewedFetching
      : activeTab === 'cart'
        ? cartFetching
        : purchasedFetching;

  const hasMore =
    activeTab === 'viewed'
      ? viewedHasMore
      : activeTab === 'cart'
        ? cartHasMore
        : purchasedHasMore;

  const maxCount = currentItems[0]?.count ?? 1;

  /* ── Scroll handler ───────────────────────────────────────────────────── */
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop - clientHeight >= 60 || !hasMore || isFetching)
      return;

    if (activeTab === 'viewed') {
      const next = viewedData?.data.pageInfo.nextCursor ?? undefined;
      if (next) setViewedCursor(next);
    } else if (activeTab === 'cart') {
      const next = cartData?.data.pageInfo.nextCursor ?? undefined;
      if (next) setCartCursor(next);
    } else {
      const next = purchasedData?.data.pageInfo.nextCursor ?? undefined;
      if (next) setPurchasedCursor(next);
    }
  };

  const tabs = [
    {
      key: 'viewed' as const,
      label: i18n.t('tracking.analytics.topViewed'),
      icon: <Eye size={12} />
    },
    {
      key: 'cart' as const,
      label: i18n.t('tracking.analytics.topCart'),
      icon: <ShoppingBag size={12} />
    },
    {
      key: 'purchased' as const,
      label: i18n.t('tracking.analytics.topPurchased'),
      icon: <ShoppingCart size={12} />
    }
  ];

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden'
      }}
    >
      {/* Tabs header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          borderBottom: '1px solid var(--border)'
        }}
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '10px 4px',
                background: active ? 'var(--badge-active-bg)' : 'transparent',
                border: 'none',
                borderBottom: active
                  ? '2px solid var(--primary)'
                  : '2px solid transparent',
                color: active ? 'var(--primary)' : 'var(--muted-foreground)',
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.15s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable list */}
      <div
        onScroll={handleScroll}
        style={{ maxHeight: 400, overflowY: 'auto', scrollbarWidth: 'thin' }}
      >
        {currentItems.length === 0 && isFetching ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              style={{
                padding: '10px 16px',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 13,
                  borderRadius: 4,
                  background: 'var(--muted)',
                  flexShrink: 0
                }}
              />
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--radius)',
                  background: 'var(--muted)',
                  flexShrink: 0
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    height: 11,
                    borderRadius: 4,
                    background: 'var(--muted)',
                    width: '60%'
                  }}
                />
                <div
                  style={{
                    height: 3,
                    borderRadius: 9999,
                    background: 'var(--muted)',
                    marginTop: 8
                  }}
                />
              </div>
              <div
                style={{
                  width: 32,
                  height: 11,
                  borderRadius: 4,
                  background: 'var(--muted)'
                }}
              />
            </div>
          ))
        ) : currentItems.length === 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 20px',
              gap: 10
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Package size={20} style={{ color: 'var(--muted-foreground)' }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p
                style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 600,
                  fontSize: 13,
                  color: 'var(--muted-foreground)',
                  margin: 0
                }}
              >
                {i18n.t('tracking.analytics.noData')}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: 11,
                  color: 'var(--muted-foreground)',
                  margin: '4px 0 0',
                  opacity: 0.7
                }}
              >
                {i18n.t('tracking.analytics.noDataDesc')}
              </p>
            </div>
          </div>
        ) : (
          currentItems.map((p, i) => {
            const pct = (p.count / maxCount) * 100;
            return (
              <div
                key={`${p.productId}-${i}`}
                style={{
                  padding: '10px 16px',
                  borderBottom:
                    i < currentItems.length - 1
                      ? '1px solid var(--border)'
                      : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  transition: 'background 0.15s'
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'var(--accent)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 800,
                    fontSize: 13,
                    color: i < 3 ? 'var(--primary)' : 'var(--muted-foreground)',
                    width: 16,
                    textAlign: 'center',
                    flexShrink: 0
                  }}
                >
                  {i + 1}
                </span>

                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 'var(--radius)',
                    background: 'var(--muted)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Package
                    size={14}
                    style={{ color: 'var(--muted-foreground)' }}
                  />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: 'var(--font)',
                      fontWeight: 600,
                      fontSize: 12,
                      color: 'var(--foreground)',
                      margin: 0,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {p.name}
                  </p>
                  <div
                    style={{
                      marginTop: 4,
                      height: 3,
                      borderRadius: 9999,
                      background: 'var(--muted)',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        background: 'linear-gradient(90deg, #F08C00, #FFD740)',
                        borderRadius: 9999
                      }}
                    />
                  </div>
                </div>

                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: 12,
                    color: 'var(--foreground)',
                    flexShrink: 0
                  }}
                >
                  {p.count.toLocaleString()}
                </span>
              </div>
            );
          })
        )}

        {isFetching && currentItems.length > 0 && (
          <div
            style={{
              padding: '10px',
              textAlign: 'center',
              fontFamily: 'var(--font)',
              fontSize: 11,
              color: 'var(--muted-foreground)'
            }}
          >
            {i18n.t('common.loading')}…
          </div>
        )}
      </div>
    </div>
  );
}
