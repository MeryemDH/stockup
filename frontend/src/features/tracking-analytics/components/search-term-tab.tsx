/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, SearchX } from 'lucide-react';
import { useGetTopSearchTerms } from '../api/get-top-search-terms';
import { useGetZeroResultSearches } from '../api/get-zero-result-searches';
import type {
  SearchTermItem,
  ZeroResultItem,
  RawTopSearchTermNode,
  RawZeroResultSearchNode
} from '../types';
import { LIMIT } from '@shared/constants/page-sizes';
/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function SearchTermsTabs({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const [tab, setTab] = useState<'popular' | 'zero'>('popular');

  /* ── Popular state ────────────────────────────────────────────────────── */
  const [popularCursor, setPopularCursor] = useState<string | undefined>(
    undefined
  );
  const [popularItems, setPopularItems] = useState<SearchTermItem[]>([]);
  const [popularHasMore, setPopularHasMore] = useState(true);
  const popularProcessed = useRef(new Set<string>());

  /* ── Zero state ───────────────────────────────────────────────────────── */
  const [zeroCursor, setZeroCursor] = useState<string | undefined>(undefined);
  const [zeroItems, setZeroItems] = useState<ZeroResultItem[]>([]);
  const [zeroHasMore, setZeroHasMore] = useState(true);
  const zeroProcessed = useRef(new Set<string>());

  /* ── API hooks ────────────────────────────────────────────────────────── */
  const { data: popularData, isFetching: popularFetching } =
    useGetTopSearchTerms({
      queryParamsInput: { limit: LIMIT, cursor: popularCursor, date }
    });
  const { data: zeroData, isFetching: zeroFetching } = useGetZeroResultSearches(
    {
      queryParamsInput: { limit: LIMIT, cursor: zeroCursor, date }
    }
  );

  /* ── Accumulate effects ───────────────────────────────────────────────── */
  useEffect(() => {
    if (!popularData) return;
    const key = popularCursor ?? '__first__';
    if (popularProcessed.current.has(key)) return;
    popularProcessed.current.add(key);
    setPopularItems((prev) => [
      ...prev,
      ...popularData.data.nodes.map((n: RawTopSearchTermNode) => ({
        term: n.search_term,
        count: n.searches,
        results: Math.round(n.average_results_count ?? 0),
        source: n.source
      }))
    ]);
    setPopularHasMore(popularData.data.pageInfo.hasNextPage);
  }, [popularData, popularCursor]);

  useEffect(() => {
    if (!zeroData) return;
    const key = zeroCursor ?? '__first__';
    if (zeroProcessed.current.has(key)) return;
    zeroProcessed.current.add(key);
    setZeroItems((prev) => [
      ...prev,
      ...zeroData.data.nodes.map((n: RawZeroResultSearchNode) => ({
        term: n.search_term,
        count: n.zero_result_count,
        source: n.source
      }))
    ]);
    setZeroHasMore(zeroData.data.pageInfo.hasNextPage);
  }, [zeroData, zeroCursor]);

  /* ── Derived per-active-tab values ───────────────────────────────────── */
  const isFetching = tab === 'popular' ? popularFetching : zeroFetching;
  const hasMore = tab === 'popular' ? popularHasMore : zeroHasMore;

  /* ── Scroll handler ───────────────────────────────────────────────────── */
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop - clientHeight >= 60 || !hasMore || isFetching)
      return;

    if (tab === 'popular') {
      const next = popularData?.data.pageInfo.nextCursor ?? undefined;
      if (next) setPopularCursor(next);
    } else {
      const next = zeroData?.data.pageInfo.nextCursor ?? undefined;
      if (next) setZeroCursor(next);
    }
  };

  const tabs = [
    {
      key: 'popular' as const,
      label: i18n.t('tracking.analytics.popularSearches'),
      icon: <Search size={12} />
    },
    {
      key: 'zero' as const,
      label: i18n.t('tracking.analytics.zeroResults'),
      icon: <SearchX size={12} />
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
          gridTemplateColumns: '1fr 1fr',
          borderBottom: '1px solid var(--border)',
          height: '50px'
          
        }}
      >
        {tabs.map((t2) => {
          const active = tab === t2.key;
          return (
            <button
              key={t2.key}
              type="button"
              onClick={() => setTab(t2.key)}
              style={{
                padding: '10px 8px',
                background: active ? 'var(--badge-active-bg)' : 'var(--background)',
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
              {t2.icon} {t2.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable list */}
      <div
        onScroll={handleScroll}
        style={{
          maxHeight: 400,
          overflowY: 'auto',
          scrollbarWidth: 'thin',
          padding: '8px 0'
        }}
      >
        {/* Popular tab */}
        {tab === 'popular' &&
          (popularItems.length === 0 && popularFetching ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  borderBottom: '1px solid var(--border)'
                }}
              >
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: '50%',
                    background: 'var(--muted)',
                    flexShrink: 0
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    height: 11,
                    borderRadius: 4,
                    background: 'var(--muted)'
                  }}
                />
                <div
                  style={{
                    width: 30,
                    height: 11,
                    borderRadius: 4,
                    background: 'var(--muted)'
                  }}
                />
                <div
                  style={{
                    width: 50,
                    height: 18,
                    borderRadius: 9999,
                    background: 'var(--muted)'
                  }}
                />
              </div>
            ))
          ) : popularItems.length === 0 ? (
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
                <Search
                  size={20}
                  style={{ color: 'var(--muted-foreground)' }}
                />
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
            popularItems.map((item, i) => (
              <div
                key={`${item.term}-${i}`}
                style={{
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  borderBottom:
                    i < popularItems.length - 1
                      ? '1px solid var(--border)'
                      : 'none',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'var(--accent)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                <Search
                  size={13}
                  style={{ color: 'var(--muted-foreground)', flexShrink: 0 }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: 12,
                    color: 'var(--foreground)',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {item.term}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: 11,
                    color: 'var(--muted-foreground)',
                    flexShrink: 0
                  }}
                >
                  {item.count}×
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: 11,
                    color:
                      item.results > 0
                        ? 'hsl(142 71% 40%)'
                        : 'var(--destructive)',
                    padding: '1px 6px',
                    borderRadius: 9999,
                    background:
                      item.results > 0
                        ? 'hsla(142 71% 40% / 0.12)'
                        : 'hsla(0 84% 60% / 0.10)',
                    border: `1px solid ${item.results > 0 ? 'hsla(142 71% 40% / 0.25)' : 'hsla(0 84% 60% / 0.20)'}`,
                    flexShrink: 0
                  }}
                >
                  {item.results} {i18n.t('tracking.analytics.results')}
                </span>
              </div>
            ))
          ))}

        {/* Zero tab */}
        {tab === 'zero' &&
          (zeroItems.length === 0 && zeroFetching ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  borderBottom: '1px solid var(--border)'
                }}
              >
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: '50%',
                    background: 'var(--muted)',
                    flexShrink: 0
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    height: 11,
                    borderRadius: 4,
                    background: 'var(--muted)'
                  }}
                />
                <div
                  style={{
                    width: 30,
                    height: 11,
                    borderRadius: 4,
                    background: 'var(--muted)'
                  }}
                />
                <div
                  style={{
                    width: 55,
                    height: 18,
                    borderRadius: 9999,
                    background: 'var(--muted)'
                  }}
                />
              </div>
            ))
          ) : zeroItems.length === 0 ? (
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
                <SearchX
                  size={20}
                  style={{ color: 'var(--muted-foreground)' }}
                />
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
            zeroItems.map((item, i) => (
              <div
                key={`${item.term}-${i}`}
                style={{
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  borderBottom:
                    i < zeroItems.length - 1
                      ? '1px solid var(--border)'
                      : 'none',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'var(--accent)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                <SearchX
                  size={13}
                  style={{ color: 'var(--destructive)', flexShrink: 0 }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: 12,
                    color: 'var(--foreground)',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {item.term}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: 11,
                    color: 'var(--muted-foreground)',
                    flexShrink: 0
                  }}
                >
                  {item.count}×
                </span>
                <span
                  style={{
                    padding: '1px 8px',
                    borderRadius: 9999,
                    background: 'hsla(0 84% 60% / 0.10)',
                    border: '1px solid hsla(0 84% 60% / 0.20)',
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: 10,
                    color: 'var(--destructive)',
                    flexShrink: 0
                  }}
                >
                  {i18n.t('tracking.analytics.zeroResultBadge')}
                </span>
              </div>
            ))
          ))}

        {isFetching && (popularItems.length > 0 || zeroItems.length > 0) && (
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
