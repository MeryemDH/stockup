import { useTranslation } from 'react-i18next';

import type { RecentOrder } from '../hooks/useDashboardStats';
import { router } from '@shared/provider/RouterProvider';
import { formatDate } from '@shared/helpers/format-date-helper';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { OrderStatus } from '@shared/types/enum';
import { OrderStatusBadge } from '@shared/components/ui/datatable/components/CellOrderStatusBadge';

interface Props {
  orders: RecentOrder[];
}

export function RecentOrdersList({ orders }: Props) {
  const { t } = useTranslation();

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 700,
            fontSize: '16px',
            color: 'var(--foreground)',
            margin: 0
          }}
        >
          {t('dashboard.recentOrders')}
        </h3>
        <button
          type="button"
          onClick={() => router.navigate({ to: '/orders' })}
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '5px 12px',
            color: 'var(--muted-foreground)',
            fontFamily: 'var(--font)',
            fontWeight: 600,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          {t('dashboard.viewAll')}
        </button>
      </div>
      <div>
        {orders.map((o, i) => (
          <div
            key={o.id}
            onClick={() => router.navigate({ to: `/orders/${o.id}` })}
            style={{
              padding: '12px 20px',
              borderBottom:
                i < orders.length - 1 ? '1px solid var(--border)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              cursor: 'pointer',
              transition: 'background 0.15s'
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = 'var(--accent)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = 'transparent')
            }
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: '13px',
                    color: 'var(--foreground)'
                  }}
                >
                  @{o.username}
                </span>
                <span
                  style={{
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: 'var(--muted-foreground)',
                    background: 'var(--muted)',
                    borderRadius: '4px',
                    padding: '1px 5px'
                  }}
                >
                  #{o.id.slice(-6).toUpperCase()}
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: '11px',
                  color: 'var(--muted-foreground)'
                }}
              >
                {formatDate(o.date)}
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: '14px',
                color: 'var(--foreground)',
                flexShrink: 0
              }}
            >
              {formatCurrency(o.total)}
            </span>
            <OrderStatusBadge status={o.status as OrderStatus} />
          </div>
        ))}
      </div>
    </div>
  );
}
