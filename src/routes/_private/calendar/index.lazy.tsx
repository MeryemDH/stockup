import { createLazyFileRoute } from '@tanstack/react-router';
import { CalendarPage } from '@features/calendar/pages/calendar';

export const Route = createLazyFileRoute('/_private/calendar/')({
  component: CalendarPage,
});
