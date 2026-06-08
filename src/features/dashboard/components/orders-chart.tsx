import { useTranslation } from 'react-i18next';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { OrderStatus } from '@shared/types/enum';
import { mockDashboardStats } from '../mock-data';

const statusColors: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: '#F59E0B',
  [OrderStatus.CONFIRMED]: '#2D52A8',
  [OrderStatus.SHIPPED]: '#3B82F6',
  [OrderStatus.DELIVERED]: '#22C55E',
  [OrderStatus.CANCELLED]: '#EF4444',
  [OrderStatus.REFUNDED]: '#6B7280'
};

export function OrdersChart() {
  const { t } = useTranslation();

  const data = Object.entries(mockDashboardStats.ordersByStatus).map(
    ([status, count]) => ({
      status: t(`orders.${status.toLowerCase()}`),
      count,
      fill: statusColors[status as OrderStatus]
    })
  );

  return (
    <div className="glass-card p-5">
      <h3 className="font-bold text-(--foreground) mb-4">
        {t('dashboard.ordersByStatus')}
      </h3>
      <div className="h-70">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="status"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 8
              }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
