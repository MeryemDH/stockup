import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate } from '@tanstack/react-router';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import type {
  DatesSetArg,
  EventClickArg,
  EventInput
} from '@fullcalendar/core';
import frLocale from '@fullcalendar/core/locales/fr';
import arLocale from '@fullcalendar/core/locales/ar';
import { cn } from '@lib/utils';
import { PageHeader } from '@shared/components/ui/page-header';
import { Loader } from '@shared/components/ui/loader';
import { useGetCalendarEvents } from '../api/get-calendar-events';
import {
  DiscountStatus,
  CustomNotificationStatus,
  OrderStatus
} from '@shared/types/enum';
import type {
  CalendarDiscount,
  CalendarOrder,
  CalendarNotification
} from '../types';

/* ─── Colors ────────────────────────────────────────────────────────────────── */
const DISCOUNT_COLOR: Record<DiscountStatus, string> = {
  [DiscountStatus.ACTIVE]: '#f08c00',
  [DiscountStatus.SCHEDULED]: '#60a5fa',
  [DiscountStatus.EXPIRED]: '#94a3b8'
};

const ORDER_COLOR: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: '#f59e0b',
  [OrderStatus.CONFIRMED]: '#3b82f6',
  [OrderStatus.SHIPPED]: '#6366f1',
  [OrderStatus.DELIVERED]: '#22c55e',
  [OrderStatus.CANCELLED]: '#ef4444',
  [OrderStatus.REFUNDED]: '#a855f7'
};

const NOTIF_COLOR: Record<CustomNotificationStatus, string> = {
  [CustomNotificationStatus.SCHEDULED]: '#8b5cf6',
  [CustomNotificationStatus.SENT]: '#10b981',
  [CustomNotificationStatus.FAILED]: '#ef4444'
};

/* ─── Filter state ──────────────────────────────────────────────────────────── */
type Filters = {
  discounts: boolean;
  orderStatuses: Set<OrderStatus>;
  notifications: boolean;
};

const ALL_ORDER_STATUSES = Object.values(OrderStatus) as OrderStatus[];

const DEFAULT_FILTERS: Filters = {
  discounts: true,
  orderStatuses: new Set(ALL_ORDER_STATUSES),
  notifications: true
};

/* ─── FilterChip ─────────────────────────────────────────────────────────────
   Works in both light and dark mode: neutral states use CSS variables,
   active state uses the event color with opacity.
   ────────────────────────────────────────────────────────────────────────── */
function FilterChip({
  active,
  color,
  label,
  onClick
}: {
  active: boolean;
  color: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-all select-none',
        active
          ? 'border-transparent'
          : 'border-border bg-transparent text-muted-foreground hover:text-foreground hover:border-border'
      )}
      style={
        active
          ? { background: color + '28', borderColor: color + '80', color }
          : undefined
      }
    >
      <span
        className="inline-block h-2 w-2 rounded-full shrink-0 transition-opacity"
        style={{ background: color, opacity: active ? 1 : 0.35 }}
      />
      {label}
    </button>
  );
}

/* ─── Filter section ────────────────────────────────────────────────────────── */
function FilterSection({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 min-w-0">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70 pt-1 shrink-0 w-20">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────────── */
export function CalendarPage() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  const { data, isPending } = useGetCalendarEvents({ params: { year, month } });

  /* ── Toggles ────────────────────────────────────────────────────────────── */
  const toggleDiscounts = () =>
    setFilters((f) => ({ ...f, discounts: !f.discounts }));

  const toggleNotifications = () =>
    setFilters((f) => ({ ...f, notifications: !f.notifications }));

  const toggleOrderStatus = (status: OrderStatus) =>
    setFilters((f) => {
      const next = new Set(f.orderStatuses);
      if (next.has(status)) {
        next.delete(status);
      } else {
        next.add(status);
      }
      return { ...f, orderStatuses: next };
    });

  /* ── Build events ────────────────────────────────────────────────────────── */
  const events: EventInput[] = (() => {
    if (!data) return [];
    const result: EventInput[] = [];

    if (filters.discounts) {
      for (const d of data.data.discounts) {
        const end = new Date(d.endDate);
        end.setDate(end.getDate() + 1);
        result.push({
          id: `discount-${d.id}`,
          title: `🏷 ${d.name}`,
          start: d.startDate,
          end: end.toISOString(),
          allDay: true,
          backgroundColor: DISCOUNT_COLOR[d.status],
          borderColor: DISCOUNT_COLOR[d.status],
          extendedProps: { type: 'discount', raw: d }
        });
      }
    }

    for (const o of data.data.orders) {
      if (!filters.orderStatuses.has(o.status)) continue;
      result.push({
        id: `order-${o.id}`,
        title: `🛒 #${o.orderNumber} ${o.customerName}`,
        start: o.createdAt,
        allDay: true,
        backgroundColor: ORDER_COLOR[o.status],
        borderColor: ORDER_COLOR[o.status],
        extendedProps: { type: 'order', raw: o }
      });
    }

    if (filters.notifications) {
      for (const n of data.data.customNotifications) {
        result.push({
          id: `notif-${n.id}`,
          title: `🔔 ${n.title}`,
          start: n.scheduledAt,
          allDay: true,
          backgroundColor: NOTIF_COLOR[n.status],
          borderColor: NOTIF_COLOR[n.status],
          extendedProps: { type: 'notification', raw: n }
        });
      }
    }

    return result;
  })();

  /* ── Navigation on click ─────────────────────────────────────────────────── */
  const handleEventClick = (info: EventClickArg) => {
    const { type, raw } = info.event.extendedProps as
      | { type: 'discount'; raw: CalendarDiscount }
      | { type: 'order'; raw: CalendarOrder }
      | { type: 'notification'; raw: CalendarNotification };

    if (type === 'discount') {
      navigate({ to: '/discounts' });
    } else if (type === 'order') {
      navigate({ to: '/orders/$orderId', params: { orderId: raw.id } });
    } else {
      navigate({ to: '/custom-notifications' });
    }
  };

  /* ── Sync month on navigation ────────────────────────────────────────────── */
  const handleDatesSet = (arg: DatesSetArg) => {
    const center = new Date((arg.start.getTime() + arg.end.getTime()) / 2);
    setYear(center.getFullYear());
    setMonth(center.getMonth() + 1);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('calendar.title')}
        description={i18n.t('calendar.description')}
      />

      {/* ── Filter card ── */}
      <div className="glass-card p-4 mb-4 space-y-2.5">
        <FilterSection label={i18n.t('calendar.filter.discounts')}>
          <FilterChip
            active={filters.discounts}
            color={DISCOUNT_COLOR[DiscountStatus.ACTIVE]}
            label={i18n.t('calendar.filter.allDiscounts')}
            onClick={toggleDiscounts}
          />
        </FilterSection>

        <div className="h-px bg-border" />

        <FilterSection label={i18n.t('calendar.filter.orders')}>
          {ALL_ORDER_STATUSES.map((s) => (
            <FilterChip
              key={s}
              active={filters.orderStatuses.has(s)}
              color={ORDER_COLOR[s]}
              label={i18n.t(`calendar.orderStatus.${s}`)}
              onClick={() => toggleOrderStatus(s)}
            />
          ))}
        </FilterSection>

        <div className="h-px bg-border" />

        <FilterSection label={i18n.t('calendar.filter.notifications')}>
          <FilterChip
            active={filters.notifications}
            color={NOTIF_COLOR[CustomNotificationStatus.SCHEDULED]}
            label={i18n.t('calendar.filter.allNotifications')}
            onClick={toggleNotifications}
          />
        </FilterSection>
      </div>

      {/* ── Calendar card ── */}
      <div className="glass-card p-4 relative">
        {isPending && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-background/60 rounded-xl">
            <Loader />
          </div>
        )}
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          buttonText={{
            today: i18n.t('calendar.today'),
            month: i18n.t('calendar.viewMonth'),
            week: i18n.t('calendar.viewWeek'),
            day: i18n.t('calendar.viewDay')
          }}
          locales={[frLocale, arLocale]}
          locale={i18n.language}
          events={events}
          datesSet={handleDatesSet}
          eventClick={handleEventClick}
          height="auto"
          eventDisplay="block"
          dayMaxEvents={4}
        />
      </div>
    </motion.div>
  );
}
