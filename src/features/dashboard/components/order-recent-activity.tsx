import { useTranslation } from 'react-i18next';
import { mockOrders } from '../mock-data';
import { formatDateTime } from '@shared/helpers/format-date-helper';
import { OrderStatusBadge } from '@shared/components/ui/datatable/components/CellOrderStatusBadge';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';

export function RecentActivity() {
  const { t, i18n } = useTranslation();
  const recent = mockOrders.slice(0, 6);

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading font-semibold text-(--foreground) mb-4">
        {t('dashboard.recentActivity')}
      </h3>
      <div className="space-y-3">
        {recent.map((order) => (
          <div
            key={order.id}
            className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{order.username}</p>
              <p className="text-xs text-(--muted-foreground)">
                {order.id} · {formatDateTime(order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt, i18n.language)}
              </p>
            </div>
            <OrderStatusBadge status={order.status} />
            <span className="text-sm font-semibold">
              {formatCurrency(order.totalAmount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
