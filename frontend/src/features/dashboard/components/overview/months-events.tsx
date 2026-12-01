/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { CalendarClock, Bell, Tag } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetMonthEvents } from '../../api/get-events-month';
import type { MonthYearProps, UpcomingEventItem } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { getStartsIn } from '@shared/helpers/format-starts-in.helper';

/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */

export const MonthEvents = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const t = (k: string) => i18n.t(k);

  const { data: res } = useGetMonthEvents({ month, year });
  const events: UpcomingEventItem[] = res?.data?.items ?? [];

  return (
    <SectionCard title={t('dashboard.upcomingEvents')} noPadding>
      {events.length === 0 ? (
        <EmptyState
          icon={<CalendarClock size={22} />}
          title={t('dashboard.noUpcomingEvents')}
          description={t('dashboard.noEventsDesc')}
        />
      ) : (
        events.map((ev, i) => {
          const isNotif = ev.type === 'NOTIFICATION';
          const meta = isNotif
            ? {
                bg: 'var(--info-subtle)',
                color: 'var(--info)',
                accent: '#3b82f6',
                label: t('dashboard.eventNotification')
              }
            : {
                bg: 'var(--badge-active-bg)',
                color: 'var(--primary)',
                accent: '#f97316',
                label: t('dashboard.eventPromotion')
              };
          const startsIn = getStartsIn(ev.startsAt, t);
          const urgency =
            startsIn === t('dashboard.today')
              ? { bg: '#ef444415', color: '#ef4444', border: '#ef444430' }
              : startsIn === t('dashboard.tomorrow')
                ? { bg: '#f59e0b15', color: '#f59e0b', border: '#f59e0b30' }
                : {
                    bg: 'var(--muted)',
                    color: 'var(--muted-foreground)',
                    border: 'var(--border)'
                  };

          return (
            <div
              key={ev.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px 12px 0',
                borderBottom:
                  i < events.length - 1 ? '1px solid var(--border)' : 'none',
                borderLeft: `3px solid ${meta.accent}`,
                transition: 'background 0.15s',
                cursor: 'default'
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = 'var(--muted)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: meta.bg,
                  color: meta.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginLeft: 13
                }}
              >
                {isNotif ? <Bell size={16} /> : <Tag size={16} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    marginBottom: 3
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '1px 7px',
                      borderRadius: 9999,
                      background: meta.bg,
                      fontFamily: 'var(--font)',
                      fontWeight: 700,
                      fontSize: '9px',
                      color: meta.color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {meta.label}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: '12px',
                    color: 'var(--foreground)',
                    margin: 0,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {ev.title}
                </p>
              </div>

              <span
                style={{
                  flexShrink: 0,
                  display: 'inline-block',
                  padding: '4px 10px',
                  borderRadius: 9999,
                  background: urgency.bg,
                  border: `1px solid ${urgency.border}`,
                  fontFamily: 'var(--font)',
                  fontWeight: 700,
                  fontSize: '10px',
                  color: urgency.color,
                  whiteSpace: 'nowrap'
                }}
              >
                {startsIn}
              </span>
            </div>
          );
        })
      )}
    </SectionCard>
  );
};
