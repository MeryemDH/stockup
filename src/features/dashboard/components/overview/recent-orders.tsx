import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '../shared/empty-state';
import { OrderStatusPill } from '../shared/order-status-pill';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { formatDate } from '@shared/helpers/format-date-helper';
import { mockRecentOrders } from '../../dashboard-mock';
import { router } from '@shared/provider/RouterProvider';

const linkBtn = {
  fontFamily: 'var(--font)',
  fontSize: '12px',
  fontWeight: 600,
  color: 'var(--primary)',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer'
} as const;

export const RecentOrders = () => {
  const { i18n } = useTranslation();
  const recentOrders = useMemo(mockRecentOrders, []);

  return (
    <SectionCard
      title={i18n.t('dashboard.recentActivity')}
      noPadding
      action={
        <button type="button" style={linkBtn} onClick={() => router.navigate({ to: '/orders' })}>
          {i18n.t('dashboard.viewAll')}
        </button>
      }
    >
      {recentOrders.length === 0 ? (
        <EmptyState icon={<ShoppingCart size={22} />}
          title={i18n.t('dashboard.noRecentOrders')}
          description={i18n.t('dashboard.noRecentOrdersDesc')} />
      ) : recentOrders.map((o, i) => (
        <div
          key={o.id}
          onClick={() => router.navigate({ to: `/orders/${o.id}` })}
          style={{
            padding: '11px 16px', display: 'flex', alignItems: 'center', gap: '10px',
            cursor: 'pointer',
            borderBottom: i < recentOrders.length - 1 ? '1px solid var(--border)' : 'none'
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '13px', color: 'var(--foreground)', margin: 0 }}>
              {o.username}
            </p>
            <span style={{ fontFamily: 'var(--font)', fontSize: '10px', color: 'var(--muted-foreground)' }}>
              {o.id} · {formatDate(o.date)}
            </span>
          </div>
          <OrderStatusPill status={o.status} />
          <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '13px', color: 'var(--foreground)' }}>
            {formatCurrency(o.total)}
          </span>
        </div>
      ))}
    </SectionCard>
  );
};
