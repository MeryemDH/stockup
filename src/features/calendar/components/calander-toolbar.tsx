/* -------------------------------------------------------------------------- */
/*                                     Dependencies                                  */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@shared/components/ui';
import { useStore } from '@shared/store';
import { CustomNotificationStatus, DiscountStatus } from '@shared/types/enum';
import {
  FILTER_OPTIONS,
  NOTIF_STATUS_CONFIG,
  ORDER_STATUS_CONFIG,
  ORDER_STATUS_OPTIONS,
  PROMO_STATUS_CONFIG,
  VIEW_OPTIONS,
} from '../constants/filter-configs';
import { useCalendarNavigation } from '../../../shared/hooks/useCalendarNavigation';

/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */
export function CalendarToolbar() {
  const { i18n } = useTranslation();
  const { navigate, getPeriodLabel } = useCalendarNavigation();
  const {
    currentView,
    activeFilters,
    activeOrderStatusFilters,
    activePromotionStatusFilters,
    activeNotificationStatusFilters,
    setView,
    setSelectedDate,
    toggleFilter,
    toggleOrderStatusFilter,
    togglePromotionStatusFilter,
    toggleNotificationStatusFilter,
  } = useStore();

  const orderActive = activeFilters.includes('ORDER');
  const promotionActive = activeFilters.includes('PROMOTION');
  const notificationActive = activeFilters.includes('NOTIFICATION');
/*********************************RENDERING******************************* */
  return (
    <div className="flex flex-col gap-3 mb-4">
      {/* Navigation + View switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navigate('prev')} className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setSelectedDate(new Date())}>
            {i18n.t('calendar.today')}
          </Button>
          <Button variant="outline" size="icon" onClick={() => navigate('next')} className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <h2 className="text-lg font-semibold capitalize ml-2">{getPeriodLabel()}</h2>
        </div>

        <div className="flex bg-(--muted-foreground)/10 rounded-lg p-0.5">
          {VIEW_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setView(opt.value)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${currentView === opt.value ? 'bg-(--background) text-(--foreground) shadow-sm' : 'text-(--muted-foreground) hover:text-(--foreground)'}`}
            >
              <opt.icon className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{i18n.t(opt.labelKey)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Event type pills */}
        {FILTER_OPTIONS.map((opt) => {
          const active = activeFilters.includes(opt.type);
          return (
            <button
              key={opt.type}
              onClick={() => toggleFilter(opt.type)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all ${active ? `${opt.bgClass} ${opt.textClass} ${opt.borderClass}` : 'bg-(--muted)/30 text-(--muted-foreground) border-transparent opacity-50'}`}
            >
              <opt.icon className="h-3 w-3" />
              {i18n.t(`calendar.types.${opt.type}`)}
            </button>
          );
        })}

        {orderActive && (
          <>
            <span className="text-(--muted-foreground) text-xs mx-1">|</span>

            {/* Order status sub-filters */}
            {ORDER_STATUS_OPTIONS.map((status) => {
              const active = activeOrderStatusFilters.includes(status);
              const cfg = ORDER_STATUS_CONFIG[status];
              return (
                <button
                  key={status}
                  onClick={() => toggleOrderStatusFilter(status)}
                  style={active ? { background: cfg.bg, color: cfg.color, borderColor: cfg.border } : {}}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all ${active ? 'opacity-100' : 'bg-(--muted)/30 text-(--muted-foreground) border-transparent opacity-50'}`}
                >
                  <cfg.Icon className="h-3 w-3" />
                  {i18n.t(`orders.${status.toLowerCase()}`)}
                </button>
              );
            })}
          </>
        )}

        {/* Promotion status sub-filters */}
        {promotionActive && (
          <>
            <span className="text-(--muted-foreground) text-xs mx-1">|</span>
            {([DiscountStatus.SCHEDULED, DiscountStatus.ACTIVE] as const).map((status) => {
              const active = activePromotionStatusFilters.includes(status);
              const cfg = PROMO_STATUS_CONFIG[status];
              return (
                <button
                  key={status}
                  onClick={() => togglePromotionStatusFilter(status)}
                  style={active ? { background: cfg.bg, color: cfg.color, borderColor: cfg.border } : {}}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all ${active ? 'opacity-100' : 'bg-(--muted)/30 text-(--muted-foreground) border-transparent opacity-50'}`}
                >
                  <cfg.Icon className="h-3 w-3" />
                  {i18n.t(`${status}`)}
                </button>
              );
            })}
          </>
        )}

        {/* Notification status sub-filters */}
        {notificationActive && (
          <>
            <span className="text-(--muted-foreground) text-xs mx-1">|</span>
            {([CustomNotificationStatus.SCHEDULED, CustomNotificationStatus.SENT] as const).map((status) => {
              const active = activeNotificationStatusFilters.includes(status);
              const cfg = NOTIF_STATUS_CONFIG[status];
              return (
                <button
                  key={status}
                  onClick={() => toggleNotificationStatusFilter(status)}
                  style={active ? { background: cfg.bg, color: cfg.color, borderColor: cfg.border } : {}}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all ${active ? 'opacity-100' : 'bg-(--muted)/30 text-(--muted-foreground) border-transparent opacity-50'}`}
                >
                  <cfg.Icon className="h-3 w-3" />
                  {i18n.t(`customNotifications.status.${status}`)}
                </button>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
