/* -------------------------------------------------------------------------- */
/*                                     Dependencies                                  */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Store,
  MapPin,
  Tag,
  Percent,
  Package,
  FileText,
  CalendarClock,
  Send,
  Activity,
  Bell
} from 'lucide-react';
import type { CalendarEvent } from '@shared/types/calandar';
import { CustomNotificationStatus, DiscountStatus } from '@shared/types/enum';
import { OrderStatusBadge } from '@shared/components/ui/datatable/components/CellOrderStatusBadge';
import { EVENT_TYPE_COLORS } from '../constants/event-type';
import { NOTIF_STATUS_CONFIG } from '../constants/filter-configs';
import {
  DISCOUNT_STATUS_BADGE,
  LINK_STYLE,
  VAL_STYLE
} from '../constants/event-card-styles';
import { DayRow } from './day-row';

/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */
export function DayEventCard({
  event,
  onClick
}: {
  event: CalendarEvent;
  onClick: () => void;
}) {
  const { i18n } = useTranslation();
  const eventColor = EVENT_TYPE_COLORS[event.type] ?? 'var(--primary)';
  const startTime = new Date(event.startDate).toLocaleTimeString(
    i18n.language,
    {
      hour: '2-digit',
      minute: '2-digit'
    }
  );

  const isDelivery =
    event.type === 'DELIVERY' && event.metadata?.orderStatus != null;
  const discountStatus =
    event.type === 'PROMOTION'
      ? (event.metadata?.discountStatus as DiscountStatus | undefined)
      : undefined;
  const notifStatus =
    event.type === 'NOTIFICATION'
      ? (event.metadata?.notificationStatus as
          | CustomNotificationStatus.SCHEDULED
          | CustomNotificationStatus.SENT
          | undefined)
      : undefined;

  return (
    <div
      onClick={onClick}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '14px 16px',
        cursor: 'pointer',
        transition: 'all 0.15s',
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = eventColor;
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Row 1 — Title + Time */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 800,
            fontSize: 15,
            color: 'var(--foreground)',
            margin: 0,
            lineHeight: 1.3,
            flex: 1,
            minWidth: 0
          }}
        >
          {event.title}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
          <Clock size={13} style={{ color: 'var(--muted-foreground)' }} />
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 500,
              fontSize: 12,
              color: 'var(--muted-foreground)'
            }}
          >
            {startTime}
          </span>
        </div>
      </div>

      {/* Row 3 — Metadata */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {event.type === 'DELIVERY' && (
          <>
            {isDelivery && (
              <DayRow
                icon={<Activity size={13} />}
                label={i18n.t('calendar.meta.orderStatus')}
              >
                <OrderStatusBadge status={event.metadata!.orderStatus!} />
              </DayRow>
            )}
            {event.metadata?.customerUsername && (
              <DayRow
                icon={<User size={13} />}
                label={i18n.t('calendar.meta.customer')}
              >
                <span style={VAL_STYLE}>{event.metadata.customerUsername}</span>
              </DayRow>
            )}
            {event.metadata?.shopName && (
              <DayRow
                icon={<Store size={13} />}
                label={i18n.t('calendar.meta.shop')}
              >
                <span style={VAL_STYLE}>{event.metadata.shopName}</span>
              </DayRow>
            )}
            {event.metadata?.mapsUrl && (
              <DayRow
                icon={<MapPin size={13} />}
                label={i18n.t('calendar.meta.location')}
              >
                <a
                  href={event.metadata.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={LINK_STYLE}
                >
                  Google Maps ↗
                </a>
              </DayRow>
            )}
          </>
        )}

        {event.type === 'PROMOTION' && (
          <>
            {discountStatus != null && (
              <DayRow
                icon={<Activity size={13} />}
                label={i18n.t('calendar.meta.promotionStatus')}
              >
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: 11,
                    padding: '3px 10px',
                    borderRadius: 9999,
                    background: DISCOUNT_STATUS_BADGE[discountStatus].bg,
                    color: DISCOUNT_STATUS_BADGE[discountStatus].color,
                    border: `1px solid ${DISCOUNT_STATUS_BADGE[discountStatus].border}`
                  }}
                >
                  {i18n.t(`${discountStatus}`)}
                </span>
              </DayRow>
            )}
            {event.metadata?.promoName && (
              <DayRow
                icon={<Tag size={13} />}
                label={i18n.t('calendar.meta.promo')}
              >
                <span style={{ ...VAL_STYLE, fontWeight: 600 }}>
                  {event.metadata.promoName}
                </span>
              </DayRow>
            )}
            {(event.metadata?.discountValue !== undefined ||
              event.metadata?.discountPercent !== undefined) && (
              <DayRow
                icon={<Percent size={13} />}
                label={i18n.t('calendar.meta.discount')}
              >
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--primary)'
                  }}
                >
                  -
                  {event.metadata.discountValue !== undefined
                    ? `${event.metadata.discountValue}€`
                    : `${event.metadata.discountPercent}%`}
                </span>
              </DayRow>
            )}
            {event.metadata?.productCount !== undefined && (
              <DayRow
                icon={<Package size={13} />}
                label={i18n.t('calendar.meta.products')}
              >
                <span style={VAL_STYLE}>
                  {event.metadata.productCount === 0
                    ? i18n.t('calendar.meta.allProducts')
                    : `${event.metadata.productCount} ${i18n.t('calendar.meta.productsCount')}`}
                </span>
              </DayRow>
            )}
            {event.metadata?.promoEndDate && (
              <DayRow
                icon={<CalendarIcon size={13} />}
                label={i18n.t('calendar.meta.until')}
              >
                <span style={VAL_STYLE}>
                  {new Date(event.metadata.promoEndDate).toLocaleDateString(
                    'fr-FR',
                    { day: '2-digit', month: 'short', year: 'numeric' }
                  )}
                </span>
              </DayRow>
            )}
          </>
        )}

        {event.type === 'NOTIFICATION' && (
          <>
            {notifStatus != null && (
              <DayRow
                icon={<Bell size={13} />}
                label={i18n.t('calendar.meta.notificationStatus')}
              >
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 700,
                    fontSize: 11,
                    padding: '3px 10px',
                    borderRadius: 9999,
                    background: NOTIF_STATUS_CONFIG[notifStatus].bg,
                    color: NOTIF_STATUS_CONFIG[notifStatus].color,
                    border: `1px solid ${NOTIF_STATUS_CONFIG[notifStatus].border}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                  }}
                >
                  {notifStatus === CustomNotificationStatus.SCHEDULED ? (
                    <CalendarClock size={11} />
                  ) : (
                    <Send size={11} />
                  )}
                  {i18n.t(`customNotifications.status.${notifStatus}`)}
                </span>
              </DayRow>
            )}
            <DayRow
              icon={<CalendarClock size={13} />}
              label={i18n.t('calendar.meta.scheduledAt')}
            >
              <span style={VAL_STYLE}>
                {new Date(event.startDate).toLocaleString('fr-FR', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </DayRow>
          </>
        )}
      </div>

      {/* Row 4 — Description */}
      {event.description && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 6,
            paddingTop: 8,
            borderTop: '1px solid var(--border)'
          }}
        >
          <FileText
            size={13}
            style={{
              color: 'var(--muted-foreground)',
              flexShrink: 0,
              marginTop: 1
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 400,
              fontSize: 12,
              color: 'var(--muted-foreground)',
              margin: 0,
              lineHeight: 1.5,
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}
          >
            {event.description}
          </p>
        </div>
      )}
    </div>
  );
}
