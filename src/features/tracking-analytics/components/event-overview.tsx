/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Zap } from 'lucide-react';
import { useGetOverview } from '../api/get-overview';
import { formatEventName } from '@shared/helpers/format-event-name.helper';
import type { OverviewItem } from '../types';
import { CHART_COLORS, RANK_STYLES } from '../constants/tracking-analytics';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function EventOverview({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [allItems, setAllItems] = useState<OverviewItem[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const processedCursors = useRef(new Set<string>());

  const { data: rawData, isFetching } = useGetOverview({
    queryParamsInput: { limit: 15, cursor, date },
  });

  useEffect(() => {
    setAllItems([]);
    setCursor(undefined);
    processedCursors.current = new Set();
  }, [date]);

  useEffect(() => {
    if (!rawData) return;
    const key = cursor ?? '__first__';
    if (processedCursors.current.has(key)) return;
    processedCursors.current.add(key);
    setAllItems((prev) => {
      const seen = new Set(prev.map((i) => i.eventName));
      const incoming = rawData.data.nodes
        .map((n) => ({ eventName: n.event_name, total: n.total }))
        .filter((n) => !seen.has(n.eventName));
      return [...prev, ...incoming];
    });
    setHasMore(rawData.data.pageInfo.hasNextPage);
  }, [rawData, cursor]);

  const maxTotal = allItems.length > 0 ? Math.max(...allItems.map((i) => i.total)) : 1;
  const grandTotal = allItems.reduce((acc, i) => acc + i.total, 0);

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
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', background: 'var(--background)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Zap size={15} style={{ color: 'var(--primary)' }} />
          <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 14, color: 'var(--foreground)' }}>
            {i18n.t('tracking.analytics.eventsOverview')}
          </span>
        </div>
        <span style={{ fontFamily: 'var(--font)', fontSize: 11, fontWeight: 600, color: 'var(--muted-foreground)', background: 'var(--muted)', borderRadius: 9999, padding: '2px 8px' }}>
          {allItems.length} {i18n.t('tracking.analytics.events')}
        </span>
      </div>

      {/* List */}
      <div onScroll={handleScroll} style={{ maxHeight: 380, overflowY: 'auto', scrollbarWidth: 'thin' }}>
        {allItems.length === 0 && isFetching
          ? Array.from({ length: 7 }).map((_, i) => (
              <div key={i} style={{ padding: '11px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--muted)', flexShrink: 0 }} />
                <div style={{ width: '40%', height: 11, borderRadius: 4, background: 'var(--muted)' }} />
                <div style={{ flex: 1, height: 5, borderRadius: 4, background: 'var(--muted)' }} />
                <div style={{ width: 40, height: 11, borderRadius: 4, background: 'var(--muted)' }} />
              </div>
            ))
          : allItems.length === 0
            ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', gap: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={20} style={{ color: 'var(--muted-foreground)' }} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>{i18n.t('tracking.analytics.noData')}</p>
                  <p style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)', margin: '4px 0 0', opacity: 0.7 }}>{i18n.t('tracking.analytics.noDataDesc')}</p>
                </div>
              </div>
            )
          : allItems.map((item, i) => {
              const pct = grandTotal > 0 ? ((item.total / grandTotal) * 100).toFixed(1) : '0';
              const barPct = Math.round((item.total / maxTotal) * 100);
              const color = CHART_COLORS[i % CHART_COLORS.length];
              const rank = RANK_STYLES[i];

              return (
                <div
                  key={item.eventName}
                  style={{ padding: '10px 16px', borderBottom: i < allItems.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 10, transition: 'background 0.12s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  {/* Rank badge */}
                  <div style={{
                    width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                    background: rank ? rank.bg : 'var(--muted)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {rank
                      ? <span style={{ fontSize: 13 }}>{rank.label}</span>
                      : <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 10, color: 'var(--muted-foreground)' }}>{i + 1}</span>
                    }
                  </div>

                  {/* Event name */}
                  <span style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 12, color: 'var(--foreground)', width: 155, flexShrink: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {formatEventName(item.eventName)}
                  </span>

                  {/* Progress bar */}
                  <div style={{ flex: 1, height: 5, borderRadius: 9999, background: 'var(--muted)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${barPct}%`, background: color, borderRadius: 9999, transition: 'width 0.5s ease' }} />
                  </div>

                  {/* Count + % */}
                  <div style={{ textAlign: 'right', flexShrink: 0, width: 70 }}>
                    <span style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: 12, color: color }}>
                      {item.total.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: 'var(--font)', fontSize: 10, color: 'var(--muted-foreground)', marginLeft: 4 }}>
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}

        {isFetching && allItems.length > 0 && (
          <div style={{ padding: '10px', textAlign: 'center', fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)' }}>
            {i18n.t('common.loading')}…
          </div>
        )}
      </div>
    </div>
  );
}
