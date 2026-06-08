/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMemo } from 'react';
import { startOfWeek, addDays, format, isSameDay, isToday } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';
import { useStore } from '@shared/store';
import { EVENT_TYPE_CONFIG } from '../constants/event-type';
import type { CalendarEvent } from '@shared/types/calandar';


/* -------------------------------------------------------------------------- */
/*                                  Constants                                   */
/* -------------------------------------------------------------------------- */
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MAX_PER_SLOT = 2;

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */
type WeekViewProps = {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onSlotClick: (date: Date) => void;
  onMoreClick: (date: Date) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */
export function WeekView({ events, onEventClick, onSlotClick, onMoreClick }: WeekViewProps) {
  const { i18n } = useTranslation();
  const { language } = useStore();
  const locale = language === 'fr' ? fr : enUS;
  const selectedDate = useStore((s) => s.selectedDate);

  const weekDays = useMemo(() => {
    const ws = startOfWeek(selectedDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(ws, i));
  }, [selectedDate]);

  const eventCountByDay = useMemo(() => {
    const map = new Map<string, number>();
    events.forEach((e) => {
      const key = format(new Date(e.startDate), 'yyyy-MM-dd');
      map.set(key, (map.get(key) ?? 0) + 1);
    });
    return map;
  }, [events]);

  const getSlotEvents = (day: Date, hour: number) =>
    events.filter((e) => {
      const d = new Date(e.startDate);
      return isSameDay(d, day) && d.getHours() === hour;
    });

  const handleEventClick = (evt: CalendarEvent, e: React.MouseEvent) => {
    e.stopPropagation();
    onEventClick(evt);
  };

  const now = new Date();
  const currentHour = now.getHours();
/************************************RENDERING****************************** */
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      {/* Single scrollable container — header + grid share the same width */}
      <div className="max-h-150 overflow-y-auto">

        {/* Sticky header */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border/50 sticky top-0 z-10 bg-(--card)">
          <div className="p-2" />
          {weekDays.map((day) => (
            <div
              key={day.toISOString()}
              className={`text-center py-2 border-l border-border/20${isToday(day) ? ' bg-(--primary)/10' : ''}`}
            >
              <div className="text-xs text-muted-foreground uppercase">
                {format(day, 'EEE', { locale })}
              </div>
              <div className={`text-sm font-semibold mt-0.5 w-7 h-7 mx-auto flex items-center justify-center rounded-full${isToday(day) ? ' bg-(--primary) text-(--primary-foreground)' : ''}`}>
                {format(day, 'd')}
              </div>
              {isToday(day) && (
                <div className="text-[10px] font-semibold text-(--primary) mt-0.5">
                  {i18n.t('calendar.today')}
                </div>
              )}
              {(() => {
                const count = eventCountByDay.get(format(day, 'yyyy-MM-dd')) ?? 0;
                return count > 0 ? (
                  <div className="text-[9px] font-semibold bg-(--primary)/15 text-(--primary) rounded-full px-1.5 py-0.5 leading-none inline-block mt-0.5">
                    {count}
                  </div>
                ) : null;
              })()}
            </div>
          ))}
        </div>

        {/* Time grid */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)]">
        {HOURS.map((hour) => (
          <div key={hour} className="contents">
            {/* Hour label */}
            <div className={`h-60 border-b border-border/10 flex items-start justify-end pr-2 pt-0.5${isToday(new Date()) && hour === currentHour ? ' text-(--primary)' : ''}`}>
              <span className={`text-[10px] ${hour === currentHour ? 'text-(--primary) font-semibold' : 'text-(--muted-foreground)'}`}>
                {String(hour).padStart(2, '0')}:00
              </span>
            </div>

            {/* Day cells for this hour */}
            {weekDays.map((day) => {
              const slotEvents = getSlotEvents(day, hour);
              const shown = slotEvents.slice(0, MAX_PER_SLOT);
              const hiddenCount = slotEvents.length - MAX_PER_SLOT;
              const slotDate = new Date(day);
              slotDate.setHours(hour, 0, 0, 0);
              const isCurrentSlot = isToday(day) && hour === currentHour;

              return (
                <div
                  key={`${day.toISOString()}-${hour}`}
                  onClick={() => onSlotClick(slotDate)}
                  className={`h-60 border-b border-l border-border/10 cursor-pointer hover:bg-muted/10 overflow-hidden${isCurrentSlot ? ' bg-(--primary)/5 border-t border-t-(--primary)/40' : ''}`}
                >
                  {slotEvents.length > 0 && (
                    <div className="flex flex-col gap-0.5 p-0.5 h-full">
                      {shown.map((evt) => {
                        const cfg = EVENT_TYPE_CONFIG[evt.type];
                        const color = evt.color ?? cfg.color;
                        return (
                          <button
                            key={evt.id}
                            onClick={(e) => handleEventClick(evt, e)}
                            className="w-full flex items-center gap-1 rounded px-1 py-0.5 text-[10px] font-medium truncate border-l-2 transition-colors hover:brightness-125"
                            style={{
                              borderLeftColor: color,
                              backgroundColor: color + '22',
                              color,
                            }}
                          >
                            <span className="truncate">{evt.title}</span>
                          </button>
                        );
                      })}
                      {hiddenCount > 0 && (
                        <button
                          onClick={(e) => { e.stopPropagation(); onMoreClick(slotDate); }}
                          className="text-[10px] text-(--muted-foreground) pl-1 leading-none hover:text-(--foreground) transition-colors"
                        >
                          +{hiddenCount} more
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
        </div>

      </div>
    </div>
  );
}
