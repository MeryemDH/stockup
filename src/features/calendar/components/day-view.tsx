/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { isToday } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useStore } from '@shared/store';
import type { CalendarEvent } from '@shared/types/calandar';
import { DayEventCard } from './day-event-card';

/* -------------------------------------------------------------------------- */
/*                                      Type                                  */
/* -------------------------------------------------------------------------- */

type CalendarEventProps = {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onSlotClick?: (date: Date) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                  */
/* -------------------------------------------------------------------------- */
export function DayView({ events, onEventClick }: CalendarEventProps) {
  const { i18n } = useTranslation();
  const selectedDate = useStore((s) => s.selectedDate);

  const dayEvents = events.filter(
    (e) => new Date(e.startDate).toDateString() === selectedDate.toDateString()
  );

  const eventsByHour = dayEvents.reduce<Record<number, CalendarEvent[]>>(
    (acc, e) => {
      const h = new Date(e.startDate).getHours();
      (acc[h] ||= []).push(e);
      return acc;
    },
    {}
  );

  const hoursWithEvents = Object.keys(eventsByHour).map(Number).sort((a, b) => a - b);
  const dayLabel = selectedDate.toLocaleDateString(i18n.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const dayLabelFmt = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
/************************************RENDERING****************************** */
  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--background)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <CalendarIcon size={16} style={{ color: 'var(--primary)' }} />
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 15,
              color: 'var(--foreground)'
            }}
          >
            {dayLabelFmt}
          </span>
          {isToday(selectedDate) && (
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: 11,
                color: 'var(--primary-foreground)',
                background: 'var(--primary)',
                borderRadius: 999,
                padding: '2px 8px'
              }}
            >
              {i18n.t('calendar.today')}
            </span>
          )}
        </div>
        <span
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 500,
            fontSize: 13,
            color: 'var(--muted-foreground)'
          }}
        >
          {dayEvents.length}{' '}
          {dayEvents.length === 1 ? i18n.t('calendar.event') : i18n.t('calendar.events')}
        </span>
      </div>

      <div style={{ overflowY: 'auto', maxHeight: '70vh' }}>
        {hoursWithEvents.length === 0 ? (
          <div style={{ padding: '32px 20px', textAlign: 'center', fontFamily: 'var(--font)', fontSize: 13, color: 'var(--muted-foreground)' }}>
            {i18n.t('calendar.noEvents')}
          </div>
        ) : hoursWithEvents.map((hour) => {
          const hourEvents = eventsByHour[hour];
          const hourLabel = `${String(hour).padStart(2, '0')}:00`;

          return (
            <div
              key={hour}
              style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}
            >
              <div
                style={{
                  width: 72, flexShrink: 0,
                  padding: '14px 16px 14px 0', textAlign: 'right',
                  fontFamily: 'var(--font)', fontWeight: 500, fontSize: 12,
                  color: 'var(--foreground)',
                  borderRight: '1px solid var(--border)',
                  background: 'var(--background)'
                }}
              >
                {hourLabel}
              </div>
              <div style={{ flex: 1, padding: '10px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {hourEvents.map((e) => (
                  <DayEventCard key={e.id} event={e} onClick={() => onEventClick(e)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
