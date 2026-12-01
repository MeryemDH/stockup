/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Smartphone, BarChart2 } from 'lucide-react';
import { useDeviceBreakdown } from '../hooks/useAnalytics';
import { PLATFORM_CONFIG } from '../constants/tracking-analytics';

/* -------------------------------------------------------------------------- */
/*                               Sub-Components                               */
/* -------------------------------------------------------------------------- */

function RingProgress({
  pct,
  color,
  border
}: {
  pct: number;
  color: string;
  border: string;
}) {
  const r = 22;
  const circumference = 2 * Math.PI * r;
  const dash = (pct / 100) * circumference;

  return (
    <svg
      width={54}
      height={54}
      style={{ flexShrink: 0, transform: 'rotate(-90deg)' }}
    >
      <circle
        cx={27}
        cy={27}
        r={r}
        fill="none"
        stroke={border}
        strokeWidth={5}
      />
      <circle
        cx={27}
        cy={27}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeDasharray={`${dash} ${circumference}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 0.6s ease' }}
      />
      <text
        x={27}
        y={27}
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          transform: 'rotate(90deg)',
          transformOrigin: '27px 27px',
          fontWeight: 800,
          fontSize: 11,
          fill: color,
          fontFamily: 'var(--font)'
        }}
      >
        {pct}%
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function DeviceBreakdown({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const { data: devices = [], isLoading } = useDeviceBreakdown({ date });

  const ALL_PLATFORMS = ['ANDROID', 'IOS', 'OTHER'] as const;
  const normalized = ALL_PLATFORMS.map((p) => {
    const found = devices.find((d) => d.platform === p);
    return found ?? { platform: p, users: 0, percentage: 0 };
  });

  const total = normalized.reduce((acc, d) => acc + d.users, 0);

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 20px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--background)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Smartphone size={15} style={{ color: 'var(--primary)' }} />
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--foreground)'
            }}
          >
            {i18n.t('tracking.deviceBreakdown')}
          </span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font)',
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--muted-foreground)',
            background: 'var(--muted)',
            borderRadius: 9999,
            padding: '2px 8px'
          }}
        >
          {total.toLocaleString()} {i18n.t('tracking.analytics.users')}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '20px' }}>
        {!isLoading && total === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 20px', gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BarChart2 size={20} style={{ color: 'var(--muted-foreground)' }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>{i18n.t('tracking.analytics.noData')}</p>
              <p style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)', margin: '4px 0 0', opacity: 0.7 }}>{i18n.t('tracking.analytics.noDataDesc')}</p>
            </div>
          </div>
        )}
        {/* Cards */}
        {(isLoading || total > 0) && <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12
          }}
        >
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: 'var(--radius)',
                    background: 'var(--muted)',
                    height: 96
                  }}
                />
              ))
            : normalized.map((d) => {
                const cfg =
                  PLATFORM_CONFIG[d.platform] ?? PLATFORM_CONFIG.OTHER;
                return (
                  <div
                    key={d.platform}
                    style={{
                      borderRadius: 'var(--radius)',
                      background: cfg.gradient,
                      border: `1px solid ${cfg.border}`,
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14
                    }}
                  >
                    <RingProgress
                      pct={d.percentage}
                      color={cfg.color}
                      border={cfg.border}
                    />

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          marginBottom: 6
                        }}
                      >
                        <div style={{ color: cfg.color }}>{cfg.icon}</div>
                        <span
                          style={{
                            fontFamily: 'var(--font)',
                            fontWeight: 700,
                            fontSize: 13,
                            color: cfg.color
                          }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: 'var(--font)',
                          fontWeight: 900,
                          fontSize: 24,
                          color: cfg.color,
                          margin: 0,
                          lineHeight: 1
                        }}
                      >
                        {d.users.toLocaleString()}
                      </p>
                      <span
                        style={{
                          fontFamily: 'var(--font)',
                          fontSize: 11,
                          color: cfg.color,
                          opacity: 0.7
                        }}
                      >
                        {i18n.t('tracking.analytics.users')}
                      </span>
                    </div>
                  </div>
                );
              })}
        </div>}
      </div>
    </div>
  );
}
