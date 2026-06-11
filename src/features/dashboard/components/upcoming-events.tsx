import { useTranslation } from 'react-i18next';
import { Package, Truck, Tag, Calendar } from 'lucide-react';
import type { UpcomingEvent } from '../hooks/useDashboardStats';

interface Props {
  events: UpcomingEvent[];
}

const EVENT_TYPE_ICONS: Record<string, React.ReactNode> = {
  RESTOCK: <Package size={16} />,
  DELIVERY: <Truck size={16} />,
  PROMOTION: <Tag size={16} />
};

const EVENT_TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  RESTOCK: { bg: 'hsla(142 71% 45% / 0.12)', color: 'hsl(142 71% 45%)' },
  DELIVERY: { bg: 'hsla(217 91% 60% / 0.12)', color: 'hsl(217 91% 60%)' },
  PROMOTION: { bg: 'hsl(var(--badge-active-bg))', color: 'hsl(var(--primary))' }
};

export function UpcomingEventsList({ events }: Props) {
  const { t } = useTranslation();
  return (
    <div
      style={{
        background: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'var(--radius)',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid hsl(var(--border))'
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 700,
            fontSize: '16px',
            color: 'hsl(var(--foreground))',
            margin: 0
          }}
        >
          {t('dashboard.upcomingEvents')}
        </h3>
      </div>
      <div style={{ padding: '8px 0' }}>
        {events.length === 0 && (
          <p
            style={{
              padding: '20px',
              textAlign: 'center',
              fontFamily: 'var(--font)',
              fontSize: '12px',
              color: 'hsl(var(--muted-foreground))',
              margin: 0
            }}
          >
            {t('calendar.noEvents')}
          </p>
        )}
        {events.map((event, i) => {
          const cfg = EVENT_TYPE_COLORS[event.type] ?? {
            bg: 'hsl(var(--muted))',
            color: 'hsl(var(--muted-foreground))'
          };
          return (
            <div
              key={event.id}
              style={{
                padding: '10px 20px',
                borderBottom:
                  i < events.length - 1
                    ? '1px solid hsl(var(--border))'
                    : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'background 0.15s'
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = 'hsl(var(--accent))')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  flexShrink: 0,
                  background: cfg.bg,
                  color: cfg.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {EVENT_TYPE_ICONS[event.type] ?? <Calendar size={16} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: '13px',
                    color: 'hsl(var(--foreground))',
                    margin: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {event.title}
                </p>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: '11px',
                    color: 'hsl(var(--muted-foreground))'
                  }}
                >
                  {event.startsIn}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
