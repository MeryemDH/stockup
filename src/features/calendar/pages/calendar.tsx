/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { PageHeader } from '@shared/components/ui/page-header';
import { CalendarToolbar } from '../components/calander-toolbar';
import { MonthView } from '../components/month-view';
import { WeekView } from '../components/week-view';
import { DayView } from '../components/day-view';
import { useStore } from '@shared/store';
import { router } from '@shared/provider/RouterProvider';
import { useGetCalendarEvents } from '../api/get-calendar-events';
import type { CalendarEvent } from '@shared/types/calandar';
import { DiscountStatus, DiscountType } from '@shared/types/enum';
import {
  DISCOUNT_STATUS_MAP,
  NOTIFICATION_COLOR,
  NOTIFICATION_STATUS_MAP,
  ORDER_COLOR,
  ORDER_STATUS_MAP
} from '../constants/event-maps';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export default function CalendarPage() {
  const { i18n } = useTranslation();
  const {
    currentView,
    selectedDate,
    activeFilters,
    activeOrderStatusFilters,
    activePromotionStatusFilters,
    activeNotificationStatusFilters,
    setView,
    setSelectedDate
  } = useStore();
  /*******************************HOOKS************************************** */
  const { data } = useGetCalendarEvents({
    params: {
      year: selectedDate.getFullYear(),
      month: selectedDate.getMonth() + 1
    }
  });

  const events: CalendarEvent[] = useMemo(() => {
    if (!data) return [];
    const result: CalendarEvent[] = [];

    if (activeFilters.includes('ORDER')) {
      for (const o of data.data.orders) {
        if (
          activeOrderStatusFilters.length > 0 &&
          !activeOrderStatusFilters.includes(o.status)
        )
          continue;

        result.push({
          id: o.id,
          title: `${o.orderNumber} – ${o.customerName}`,
          type: 'ORDER',
          status: ORDER_STATUS_MAP[o.status],
          startDate: o.createdAt,
          allDay: true,
          color: ORDER_COLOR[o.status],
          metadata: {
            orderId: o.id,
            orderStatus: o.status,
            shopName: o.shopName ?? undefined,
            mapsUrl: o.mapsUrl ?? undefined
          }
        });
      }
    }

    if (activeFilters.includes('PROMOTION')) {
      for (const d of data.data.discounts) {
        if (!activePromotionStatusFilters.includes(d.status as DiscountStatus.SCHEDULED | DiscountStatus.ACTIVE)) continue;
        result.push({
          id: d.id,
          title: d.name,
          type: 'PROMOTION',
          status: DISCOUNT_STATUS_MAP[d.status],
          startDate: d.startDate,
          endDate: d.endDate,
          allDay: true,
          color: '#f97316',
          metadata: {
            discountStatus: d.status,
            promoName: d.name,
            promoEndDate: d.endDate,
            ...(d.discountType === DiscountType.PERCENTAGE
              ? { discountPercent: d.discountValue }
              : { discountValue: d.discountValue })
          }
        });
      }
    }

    if (activeFilters.includes('NOTIFICATION')) {
      for (const n of data.data.customNotifications) {
        if (!activeNotificationStatusFilters.includes(n.status)) continue;

        result.push({
          id: n.id,
          title: n.title,
          type: 'NOTIFICATION',
          status: NOTIFICATION_STATUS_MAP[n.status],
          startDate: n.scheduledAt,
          allDay: false,
          color: NOTIFICATION_COLOR[n.status],
          metadata: { notificationStatus: n.status }
        });
      }
    }

    return result;
  }, [
    data,
    activeFilters,
    activeOrderStatusFilters,
    activePromotionStatusFilters,
    activeNotificationStatusFilters
  ]);

  /********************************HANDLERS******************************* */
  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    if (currentView === 'month') setView('day');
  };

  const handleMoreClick = (date: Date) => {
    setSelectedDate(date);
    setView('day');
  };

  const handleEventClick = (event: CalendarEvent) => {
    switch (event.type) {
      case 'ORDER':
        router.navigate({
          to: '/orders/$orderId',
          params: { orderId: event.metadata!.orderId! }
        });
        break;
      case 'PROMOTION':
        router.navigate({ to: '/discounts' });
        break;
      case 'NOTIFICATION':
        router.navigate({ to: '/custom-notifications' });
        break;
    }
  };

  /************************************RENDERING******************************* */
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader title={i18n.t('calendar.title')} />
      <CalendarToolbar />

      {currentView === 'month' && (
        <MonthView
          events={events}
          onEventClick={handleEventClick}
          onDateClick={handleDateClick}
          onMoreClick={handleMoreClick}
        />
      )}
      {currentView === 'week' && (
        <WeekView
          events={events}
          onEventClick={handleEventClick}
          onSlotClick={handleDateClick}
          onMoreClick={handleMoreClick}
        />
      )}
      {currentView === 'day' && (
        <DayView
          events={events}
          onEventClick={handleEventClick}
          onSlotClick={handleDateClick}
        />
      )}
    </motion.div>
  );
}
