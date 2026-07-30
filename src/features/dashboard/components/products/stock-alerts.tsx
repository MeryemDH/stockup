/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Archive, ChevronDown, Loader2 } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { formatDate } from '@shared/helpers/format-date-helper';
import { useGetStockPanel } from '../../api/get-stock-panel';
import { useGetDeadStock } from '../../api/get-dead-stock';
import type { LowStockItem, DeadStockCursorItem } from '../../types';
import { StockToggle } from '@shared/components/ui/stock-toggle';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const StockAlerts = ({ isCurrentMonth }: { isCurrentMonth: boolean }) => {
  const { i18n } = useTranslation();
  const [view, setView] = useState<'low' | 'dead'>('low');

  const { data: panelRes } = useGetStockPanel();
  const lowStock: LowStockItem[] = panelRes?.data?.lowStock ?? [];

  const { data: deadData, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetDeadStock();
  const deadStock: DeadStockCursorItem[] = deadData?.pages.flatMap((p) => p.data.nodes) ?? [];
  const deadTotal = deadData?.pages[0]?.data.total ?? 0;

  const handleDeadScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      if (!hasNextPage || isFetchingNextPage || el.scrollTop === 0) return;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
        fetchNextPage();
      }
    },
    [hasNextPage, isFetchingNextPage, fetchNextPage],
  );

  return (
    <SectionCard
      title={view === 'low' ? i18n.t('dashboard.stockAlertsTitle') : i18n.t('dashboard.deadStockTitle')}
      noPadding
      action={
        <StockToggle
          view={view}
          onChange={setView}
          lowCount={isCurrentMonth ? lowStock.length : 0}
          deadCount={isCurrentMonth ? deadTotal : 0}
          lowLabel={i18n.t('dashboard.stockLowLabel')}
          deadLabel={i18n.t('dashboard.stockDormantLabel')}
        />
      }
    >
      {view === 'low' ? (
        <>
          {!isCurrentMonth ? (
            <EmptyState icon={<AlertTriangle size={22} />}
              title="N/A"
              description={i18n.t('dashboard.realtimeOnly')} />
          ) : lowStock.length === 0 ? (
            <EmptyState icon={<AlertTriangle size={22} />}
              title={i18n.t('dashboard.noAlerts')}
              description={i18n.t('dashboard.noAlertsDesc')} />
          ) : lowStock.map((p, i) => (
            <div
              key={p.id}
              style={{
                padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 12,
                borderBottom: i < lowStock.length - 1 ? '1px solid var(--border)' : 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--muted)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: '#ef444418',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <AlertTriangle size={15} style={{ color: '#ef4444' }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', color: 'var(--foreground)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {p.name}
                  </p>
                  <span style={{
                    fontFamily: 'var(--font)', fontSize: '9px', fontWeight: 700,
                    color: '#ef4444', background: '#ef444415',
                    border: '1px solid #ef444430', borderRadius: 4,
                    padding: '1px 5px', whiteSpace: 'nowrap', flexShrink: 0,
                    textTransform: 'uppercase', letterSpacing: '0.4px',
                  }}>
                    {i18n.t('dashboard.lowStockBadge')}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '11px', color: '#ef4444', fontWeight: 600 }}>
                    {p.stock} {i18n.t('dashboard.remainingLabel')}
                  </span>
                  <span style={{ color: 'var(--border)', fontSize: '11px' }}>·</span>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '11px', color: 'var(--muted-foreground)' }}>
                    {i18n.t('dashboard.thresholdLabel', { count: p.lowStockThreshold })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </>
      ) : (
        <div
          onScroll={handleDeadScroll}
          style={{
            overflowY: 'auto',
            maxHeight: 320,
            scrollbarWidth: 'thin',
            scrollbarColor: 'var(--border) transparent',
          }}
        >
          {!isCurrentMonth ? (
            <EmptyState icon={<Archive size={22} />}
              title="N/A"
              description={i18n.t('dashboard.realtimeOnly')} />
          ) : deadStock.length === 0 && !isFetchingNextPage ? (
            <EmptyState icon={<Archive size={22} />}
              title={i18n.t('dashboard.noDeadStock')}
              description={i18n.t('dashboard.noDeadStockDesc')} />
          ) : deadStock.map((p, i) => (
            <div
              key={p.id}
              style={{
                padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 12,
                borderBottom: i < deadStock.length - 1 || hasNextPage ? '1px solid var(--border)' : 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--muted)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: 'var(--muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Archive size={15} style={{ color: 'var(--muted-foreground)' }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', color: 'var(--foreground)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {p.name}
                  </p>
                  {p.category && (
                    <span style={{
                      fontFamily: 'var(--font)', fontSize: '10px', fontWeight: 500,
                      color: 'var(--muted-foreground)', background: 'var(--muted)',
                      border: '1px solid var(--border)', borderRadius: 4,
                      padding: '1px 5px', whiteSpace: 'nowrap', flexShrink: 0,
                    }}>
                      {p.category}
                    </span>
                  )}
                </div>
                <span style={{ fontFamily: 'var(--font)', fontSize: '11px', color: 'var(--muted-foreground)' }}>
                  {p.lastSaleDate
                    ? i18n.t('dashboard.lastSaleLabel', { date: formatDate(p.lastSaleDate) })
                    : i18n.t('dashboard.neverSold')}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '15px', color: 'var(--muted-foreground)', display: 'block' }}>
                  {p.stock}
                </span>
                <span style={{ fontFamily: 'var(--font)', fontSize: '10px', color: 'var(--muted-foreground)' }}>
                  {i18n.t('dashboard.inStockLabel')}
                </span>
              </div>
            </div>
          ))}

          {isCurrentMonth && hasNextPage && (
            <div style={{
              padding: '10px 20px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 6,
            }}>
              {isFetchingNextPage
                ? <Loader2 size={14} style={{ color: 'var(--muted-foreground)' }} className="animate-spin" />
                : <ChevronDown size={14} style={{ color: 'var(--muted-foreground)' }} />}
              <span style={{ fontFamily: 'var(--font)', fontSize: '11px', color: 'var(--muted-foreground)' }}>
                {i18n.t('dashboard.moreItems', { count: deadTotal - deadStock.length })}
              </span>
            </div>
          )}
        </div>
      )}
    </SectionCard>
  );
};
