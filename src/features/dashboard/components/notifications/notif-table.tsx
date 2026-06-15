import { useTranslation } from 'react-i18next';
import { Bell } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '../shared/empty-state';

interface NotifStat {
  id: string;
  title: string;
  sent: number;
  delivered: number;
  opened: number;
  openRate: number;
}

interface NotifTableProps {
  notifs: NotifStat[];
}

const rateColor = (r: number) =>
  r >= 30 ? '#22c55e' : r >= 15 ? '#f59e0b' : '#ef4444';

export const NotifTable = ({ notifs }: NotifTableProps) => {
  const { i18n } = useTranslation();

  const headers = [
    i18n.t('dashboard.notifHeaders.notification'),
    i18n.t('dashboard.notifHeaders.sent'),
    i18n.t('dashboard.notifHeaders.delivered'),
    i18n.t('dashboard.notifHeaders.opened'),
    i18n.t('dashboard.notifHeaders.openRate')
  ];

  return (
    <SectionCard title={i18n.t('dashboard.notifPerformance')} noPadding>
      <div style={{
        display: 'grid', gridTemplateColumns: '2.5fr 0.9fr 1.1fr 1.1fr 1fr',
        padding: '10px 20px', borderBottom: '1px solid var(--border)',
        background: 'var(--muted)'
      }}>
        {headers.map((h, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font)', fontWeight: 700, fontSize: '10px',
            color: 'var(--muted-foreground)', textTransform: 'uppercase',
            letterSpacing: '0.6px', textAlign: i > 0 ? 'right' : 'left'
          }}>
            {h}
          </span>
        ))}
      </div>

      {notifs.length === 0 ? (
        <EmptyState icon={<Bell size={22} />}
          title={i18n.t('dashboard.noNotifData')}
          description={i18n.t('dashboard.noNotifDataDesc')} />
      ) : notifs.map((n, i) => {
        const deliveredPct = Math.round((n.delivered / n.sent) * 100);
        const openedPct    = Math.round((n.opened   / n.sent) * 100);
        const rc           = rateColor(n.openRate);
        return (
          <div
            key={n.id}
            style={{
              display: 'grid', gridTemplateColumns: '2.5fr 0.9fr 1.1fr 1.1fr 1fr',
              padding: '13px 20px', alignItems: 'center',
              borderBottom: i < notifs.length - 1 ? '1px solid var(--border)' : 'none',
              transition: 'background 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--muted)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0, background: 'var(--badge-active-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bell size={14} style={{ color: '#f97316' }} />
              </div>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', color: 'var(--foreground)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {n.title}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', color: 'var(--foreground)' }}>
                {n.sent.toLocaleString()}
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '14px', color: '#22c55e' }}>
                {n.delivered.toLocaleString()}
              </span>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '11px', color: 'var(--muted-foreground)', margin: '2px 0 0' }}>
                {i18n.t('dashboard.ofSent', { pct: deliveredPct })}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '14px', color: '#3b82f6' }}>
                {n.opened.toLocaleString()}
              </span>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '11px', color: 'var(--muted-foreground)', margin: '2px 0 0' }}>
                {i18n.t('dashboard.ofSent', { pct: openedPct })}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 9999, background: `${rc}18`, border: `1px solid ${rc}40`, fontFamily: 'var(--font)', fontWeight: 700, fontSize: '12px', color: rc }}>
                {n.openRate.toFixed(1)}%
              </span>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '11px', color: 'var(--muted-foreground)', margin: '4px 0 0' }}>
                {i18n.t('dashboard.openRateLabel')}
              </p>
            </div>
          </div>
        );
      })}
    </SectionCard>
  );
};
