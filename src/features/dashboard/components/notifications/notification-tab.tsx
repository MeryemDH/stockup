import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle2, Bell, TrendingUp } from 'lucide-react';
import { KpiCard } from '../shared/kpi-card';
import { EngagementFunnel } from './engagement-funnel';
import { NotifTable } from './notif-table';
import { mockNotificationStats } from '../../dashboard-mock';
import { useIsMobile } from '@shared/hooks/use-is-mobile';

export const NotificationsTab = () => {
  const { i18n } = useTranslation();
  const notifs = useMemo(mockNotificationStats, []);
  const isMobile = useIsMobile();

  const totalSent      = notifs.reduce((s, n) => s + n.sent, 0);
  const totalDelivered = notifs.reduce((s, n) => s + n.delivered, 0);
  const totalOpened    = notifs.reduce((s, n) => s + n.opened, 0);
  const avgRate        = notifs.length ? notifs.reduce((s, n) => s + n.openRate, 0) / notifs.length : 0;

  const kpis = [
    {
      label: i18n.t('dashboard.kpi.notifSent'),
      value: totalSent,
      icon: <Send size={18} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: i18n.t('dashboard.kpi.notifDelivered'),
      value: totalDelivered,
      icon: <CheckCircle2 size={18} />,
      iconBg: 'var(--success-subtle)',
      iconColor: 'var(--success)'
    },
    {
      label: i18n.t('dashboard.kpi.notifOpened'),
      value: totalOpened,
      icon: <Bell size={18} />,
      iconBg: 'var(--info-subtle)',
      iconColor: 'var(--info)'
    },
    {
      label: i18n.t('dashboard.kpi.avgOpenRate'),
      value: `${avgRate.toFixed(1)}%`,
      icon: <TrendingUp size={18} />,
      iconBg: 'var(--muted)',
      iconColor: 'var(--muted-foreground)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4,1fr)', gap: '12px' }}>
        {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
      </div>

      <EngagementFunnel
        totalSent={totalSent}
        totalDelivered={totalDelivered}
        totalOpened={totalOpened}
        hasData={notifs.length > 0}
      />

      <NotifTable notifs={notifs} />
    </div>
  );
};
