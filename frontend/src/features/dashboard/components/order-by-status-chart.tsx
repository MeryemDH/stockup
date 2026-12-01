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
import type { OrdersByStatus } from '../hooks/useDashboardStats';

interface Props {
  data: OrdersByStatus[];
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'hsl(var(--warning))',
  CONFIRMED: 'hsl(217 91% 60%)',
  SHIPPED: 'hsl(190 90% 50%)',
  DELIVERED: 'hsl(142 71% 45%)',
  CANCELLED: 'hsl(var(--destructive))',
  REFUNDED: 'hsl(var(--muted-foreground))'
};

export function OrdersByStatusChart({ data }: Props) {
  const { t } = useTranslation();
  const STATUS_LABELS: Record<string, string> = {
    PENDING: t('orders.pending'),
    CONFIRMED: t('orders.confirmed'),
    SHIPPED: t('orders.shipped'),
    DELIVERED: t('orders.delivered'),
    CANCELLED: t('orders.cancelled'),
    REFUNDED: t('orders.refunded')
  };

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '20px'
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 700,
          fontSize: '16px',
          color: 'var(--foreground)',
          margin: '0 0 20px'
        }}
      >
        {t('dashboard.ordersByStatus')}
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="status"
            tick={{
              fontFamily: 'var(--font)',
              fontSize: 10,
              fill: 'var(--muted-foreground)'
            }}
            tickFormatter={(s) => STATUS_LABELS[s] ?? s}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{
              fontFamily: 'var(--font)',
              fontSize: 11,
              fill: 'var(--muted-foreground)'
            }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              fontFamily: 'var(--font)',
              fontSize: '12px'
            }}
            formatter={(value: number, _n, props) => [
              value,
              STATUS_LABELS[props.payload.status] ?? props.payload.status
            ]}
            labelFormatter={() => ''}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={STATUS_COLORS[entry.status] ?? 'var(--primary)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
