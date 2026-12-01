import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { useDashboardRevenue } from '../hooks/useDashboardStats';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';

export function RevenueChart() {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('month');
  const { data = [] } = useDashboardRevenue(period);

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '20px'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px'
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
          {t('dashboard.revenueChart')}
        </h3>
        <div style={{ display: 'flex', gap: '4px' }}>
          {(['day', 'week', 'month'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              style={{
                padding: '5px 12px',
                borderRadius: 'var(--radius)',
                border:
                  period === p
                    ? '1px solid var(--primary)'
                    : '1px solid var(--border)',
                background:
                  period === p ? 'var(--badge-active-bg)' : 'transparent',
                color:
                  period === p
                    ? 'var(--primary)'
                    : 'var(--muted-foreground)',
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {p === 'day'
                ? t('dashboard.periodDay')
                : p === 'week'
                  ? t('dashboard.periodWeek')
                  : t('dashboard.periodMonth')}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart
          data={data}
          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F08C00" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#F08C00" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(217 91% 60%)"
                stopOpacity={0.2}
              />
              <stop offset="95%" stopColor="hsl(217 91% 60%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{
              fontFamily: 'var(--font)',
              fontSize: 11,
              fill: 'var(--muted-foreground)'
            }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="revenue"
            tick={{
              fontFamily: 'var(--font)',
              fontSize: 11,
              fill: 'var(--muted-foreground)'
            }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            yAxisId="orders"
            orientation="right"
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
              fontSize: '12px',
              color: 'var(--foreground)'
            }}
            formatter={(value: number, name: string) =>
              name === 'revenue'
                ? [formatCurrency(value), t('dashboard.revenue')]
                : [value, t('dashboard.orders')]
            }
          />
          <Legend
            wrapperStyle={{ fontFamily: 'var(--font)', fontSize: '12px' }}
            formatter={(name) =>
              name === 'revenue'
                ? t('dashboard.revenue')
                : t('dashboard.orders')
            }
          />
          <Area
            yAxisId="revenue"
            type="monotone"
            dataKey="revenue"
            stroke="#F08C00"
            strokeWidth={2.5}
            fill="url(#revenueGradient)"
            dot={false}
            activeDot={{ r: 5, fill: '#F08C00' }}
          />
          <Area
            yAxisId="orders"
            type="monotone"
            dataKey="orders"
            stroke="hsl(217 91% 60%)"
            strokeWidth={2}
            fill="url(#ordersGradient)"
            dot={{ r: 3, fill: 'hsl(217 91% 60%)' }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
