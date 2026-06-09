/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Activity, Clock, UserPlus, RefreshCw, Users } from 'lucide-react';
import { useAnalyticsOverview } from '../hooks/useAnalytics';
import { formatDuration } from '@shared/helpers/format-duration.helper';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function AnalyticsOverviewBar({ date }: { date?: string } = {}) {
  const { i18n } = useTranslation();
  const { data: overview } = useAnalyticsOverview({ date });

  const cards = [
    {
      label: i18n.t('tracking.analytics.totalSessions'),
      value: overview?.totalSessions?.toLocaleString() ?? '—',
      icon: <Activity size={18} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: i18n.t('tracking.analytics.totalUsers'),
      value: overview?.totalUsers?.toLocaleString() ?? '—',
      icon: <Users size={18} />,
      iconBg: 'hsla(262 83% 58% / 0.15)',
      iconColor: 'hsl(262 83% 58%)'
    },
    {
      label: i18n.t('tracking.analytics.avgDuration'),
      value: overview ? formatDuration(overview.avgSessionDuration) : '—',
      icon: <Clock size={18} />,
      iconBg: 'var(--muted)',
      iconColor: 'var(--muted-foreground)'
    },
    {
      label: i18n.t('tracking.analytics.newUsers'),
      value: overview?.newUsers?.toLocaleString() ?? '—',
      icon: <UserPlus size={18} />,
      iconBg: 'hsla(142 71% 45% / 0.15)',
      iconColor: 'hsl(142 71% 45%)'
    },
    {
      label: i18n.t('tracking.analytics.returningUsers'),
      value: overview?.returningUsers?.toLocaleString() ?? '—',
      icon: <RefreshCw size={18} />,
      iconBg: 'hsla(217 91% 60% / 0.15)',
      iconColor: 'hsl(217 91% 60%)'
    }
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '12px'
      }}
    >
      {cards.map((c, i) => (
        <div
          key={i}
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: c.iconBg,
              color: c.iconColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {c.icon}
          </div>
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 500,
              fontSize: '12px',
              color: 'var(--muted-foreground)'
            }}
          >
            {c.label}
          </span>
          <p
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 900,
              fontSize: '22px',
              color: 'var(--foreground)',
              margin: 0,
              lineHeight: 1
            }}
          >
            {c.value}
          </p>
        </div>
      ))}
    </div>
  );
}
