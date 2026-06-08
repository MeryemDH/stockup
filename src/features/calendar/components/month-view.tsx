/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  format
} from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import { Truck, Tag, Bell } from 'lucide-react';
import { useStore } from '@shared/store';
import { EVENT_TYPE_CONFIG } from '../constants/event-type';
import type { CalendarEvent, EventType } from '@shared/types/calandar';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                   */
/* -------------------------------------------------------------------------- */
const ICONS: Record<EventType, React.ElementType> = {
  DELIVERY: Truck,
  PROMOTION: Tag,
  NOTIFICATION: Bell
};

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

type MonthViewProps = {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onDateClick: (date: Date) => void;
  onMoreClick: (date: Date) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */
export function MonthView({
  events,
  onEventClick,
  onDateClick,
  onMoreClick
}: MonthViewProps) {
  const { i18n } = useTranslation();
  const { language } = useStore();
  const locale = language === 'fr' ? fr : enUS;
  const selectedDate = useStore((s) => s.selectedDate);

  const days = useMemo(() => {
    const monthStart = startOfMonth(selectedDate);
    const monthEnd = endOfMonth(selectedDate);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [selectedDate]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(new Date(), { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return format(d, 'EEE', { locale });
    });
  }, [locale]);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach((evt) => {
      const key = format(new Date(evt.startDate), 'yyyy-MM-dd');
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(evt);
    });
    return map;
  }, [events]);

  /************************************RENDERING****************************** */
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      {/* Single grid — headers + cells share the same column template */}
      <div className="grid grid-cols-7">
        {/* Weekday headers */}
        {weekDays.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-semibold text-muted-foreground py-2 uppercase border-b border-border/50"
          >
            {d}
          </div>
        ))}

        {/* Day cells */}
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd');
          const dayEvents = eventsByDay.get(key) || [];
          const inMonth = isSameMonth(day, selectedDate);
          const today = isToday(day);
          const maxShow = 3;
          return (
            <div
              key={key}
              onClick={() => onDateClick(day)}
              className={`min-h-25 border-b border-r border-border/20 p-1.5 cursor-pointer transition-colors hover:bg-(--muted)/20 overflow-hidden${!inMonth ? ' opacity-30' : ''}`}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex flex-col items-center gap-0.5">
                  <span
                    className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full${today ? ' bg-(--primary) text-(--primary-foreground)' : ''}`}
                  >
                    {format(day, 'd')}
                  </span>
                  {today && (
                    <span className="text-[9px] font-semibold text-(--primary) leading-none">
                      {i18n.t('calendar.today')}
                    </span>
                  )}
                </div>
                {dayEvents.length > 0 && (
                  <span className="text-[9px] font-semibold bg-(--primary)/15 text-(--primary) rounded-full px-1.5 py-0.5 leading-none">
                    {dayEvents.length}
                  </span>
                )}
              </div>
              <div className="space-y-0.5">
                {dayEvents.slice(0, maxShow).map((evt) => {
                  const cfg = EVENT_TYPE_CONFIG[evt.type];
                  const color = evt.color ?? cfg.color;
                  const Icon = ICONS[evt.type];
                  return (
                    <button
                      key={evt.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick(evt);
                      }}
                      className="w-full flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium truncate border-l-2 transition-colors hover:brightness-125"
                      style={{
                        borderLeftColor: color,
                        backgroundColor: color + '22',
                        color
                      }}
                    >
                      <Icon className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">{evt.title}</span>
                    </button>
                  );
                })}
                {dayEvents.length > maxShow && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoreClick(day);
                    }}
                    className="text-[10px] text-(--muted-foreground) pl-1 hover:text-(--foreground) transition-colors"
                  >
                    +{dayEvents.length - maxShow} {i18n.t('calendar.more')}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
