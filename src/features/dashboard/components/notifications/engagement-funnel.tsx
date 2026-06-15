import { useTranslation } from 'react-i18next';
import { Send, CheckCircle2, Bell, ChevronDown } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '../shared/empty-state';

interface EngagementFunnelProps {
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  hasData: boolean;
}

export const EngagementFunnel = ({ totalSent, totalDelivered, totalOpened, hasData }: EngagementFunnelProps) => {
  const { i18n } = useTranslation();

  const steps = [
    { labelKey: 'dashboard.funnelSent',      value: totalSent,      color: '#f97316', Icon: Send         },
    { labelKey: 'dashboard.funnelDelivered', value: totalDelivered, color: '#22c55e', Icon: CheckCircle2 },
    { labelKey: 'dashboard.funnelOpened',    value: totalOpened,    color: '#3b82f6', Icon: Bell         },
  ] as const;

  return (
    <SectionCard title={i18n.t('dashboard.engagementFunnel')}>
      {!hasData ? (
        <EmptyState icon={<Bell size={22} />} height={160}
          title={i18n.t('dashboard.noNotifData')}
          description={i18n.t('dashboard.noNotifDataDesc')} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {steps.map((step, i, arr) => {
            const pct     = Math.round((step.value / arr[0].value) * 100);
            const dropOff = i > 0 ? Math.round(((arr[i - 1].value - step.value) / arr[i - 1].value) * 100) : null;
            const Icon = step.Icon;
            return (
              <div key={i}>
                {dropOff !== null && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 0 5px 44px' }}>
                    <ChevronDown size={12} style={{ color: 'var(--muted-foreground)' }} />
                    <span style={{ fontFamily: 'var(--font)', fontSize: '10px', color: 'var(--muted-foreground)' }}>
                      {i18n.t('dashboard.dropOff', { pct: dropOff })}
                    </span>
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: step.color + '20',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Icon size={14} style={{ color: step.color }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font)', fontSize: 12, fontWeight: 600, color: 'var(--foreground)', width: 72, flexShrink: 0 }}>
                    {i18n.t(step.labelKey)}
                  </span>
                  <div style={{ flex: 1, height: 28, borderRadius: 6, background: 'var(--muted)', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${pct}%`, borderRadius: 6,
                      background: `linear-gradient(90deg, ${step.color}66, ${step.color})`,
                      transition: 'width 0.8s ease'
                    }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font)', fontWeight: 800, fontSize: 13, color: step.color, width: 56, textAlign: 'right', flexShrink: 0 }}>
                    {step.value.toLocaleString()}
                  </span>
                  <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 11, color: 'var(--muted-foreground)', width: 36, textAlign: 'right', flexShrink: 0 }}>
                    {pct}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </SectionCard>
  );
};
