/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { TrendingUp } from 'lucide-react';
import { useConversionFunnel } from '../hooks/useAnalytics';
import { FUNNEL_STEP_ICONS } from '../constants/tracking-analytics';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function ConversionFunnelChart({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const { data = [], isLoading } = useConversionFunnel({ date });

  const labels: Record<string, string> = {
    VIEWED: i18n.t('tracking.analytics.funnelViewed'),
    ADDED_TO_CART: i18n.t('tracking.analytics.funnelCart'),
    CHECKOUT: i18n.t('tracking.analytics.funnelCheckout'),
    PURCHASED: i18n.t('tracking.analytics.funnelPurchased')
  };

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border))',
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
        {i18n.t('tracking.analytics.conversionFunnel')}
      </h3>
      {!isLoading && data.every((s) => s.count === 0) && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 20px', gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={20} style={{ color: 'var(--muted-foreground)' }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>{i18n.t('tracking.analytics.noData')}</p>
            <p style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)', margin: '4px 0 0', opacity: 0.7 }}>{i18n.t('tracking.analytics.noDataDesc')}</p>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {data.map((step, i) => (
          <div key={step.step}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 6
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: 'var(--badge-active-bg)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {FUNNEL_STEP_ICONS[step.step]}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: '13px',
                    color: 'var(--foreground)'
                  }}
                >
                  {labels[step.step] ?? step.step}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: '13px',
                    color: 'var(--foreground)'
                  }}
                >
                  {step.count.toLocaleString()}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: '11px',
                    color: 'var(--primary)',
                    background: 'var(--badge-active-bg)',
                    padding: '2px 8px',
                    borderRadius: '9999px'
                  }}
                >
                  {step.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
            <div
              style={{
                height: 8,
                borderRadius: 9999,
                background: 'var(--muted)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${step.percentage}%`,
                  background: `linear-gradient(90deg, #F08C00, ${i === data.length - 1 ? 'hsl(142 71% 45%)' : '#FFD740'})`,
                  borderRadius: 9999,
                  transition: 'width 0.5s'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
