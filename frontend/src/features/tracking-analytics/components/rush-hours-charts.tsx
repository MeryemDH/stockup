/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Clock } from 'lucide-react';
import { useRushHours } from '../hooks/useAnalytics';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function RushHoursChart({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const { data = [], isLoading } = useRushHours({ date });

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
          fontSize: '15px',
          color: 'var(--foreground)',
          margin: '0 0 16px'
        }}
      >
        {i18n.t('tracking.analytics.rushHours')}
      </h3>
      {!isLoading && data.length === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={20} style={{ color: 'var(--muted-foreground)' }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>{i18n.t('tracking.analytics.noData')}</p>
            <p style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)', margin: '4px 0 0', opacity: 0.7 }}>{i18n.t('tracking.analytics.noDataDesc')}</p>
          </div>
        </div>
      )}
      {(isLoading || data.length > 0) && <ResponsiveContainer width="100%" height={240}>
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
            dataKey="hour"
            tick={{
              fontFamily: 'var(--font)',
              fontSize: 10,
              fill: 'var(--muted-foreground)'
            }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(h) => `${h}h`}
          />
          <YAxis
            tick={{
              fontFamily: 'var(--font)',
              fontSize: 10,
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
            labelFormatter={(h) => `${h}h`}
          />
          <Legend
            wrapperStyle={{ fontFamily: 'var(--font)', fontSize: '11px' }}
          />
          <Bar
            dataKey="sessions"
            name={i18n.t('tracking.analytics.sessions') as string}
            fill="#F08C00"
            radius={[3, 3, 0, 0]}
          />
          <Bar
            dataKey="orders"
            name={i18n.t('tracking.orders') as string}
            fill="hsl(217 91% 60%)"
            radius={[3, 3, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>}
    </div>
  );
}
