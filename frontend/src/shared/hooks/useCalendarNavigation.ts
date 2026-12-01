import {
  format,
  addMonths, subMonths,
  addWeeks,  subWeeks,
  addDays,   subDays,
  startOfWeek, endOfWeek,
} from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';
import { useStore } from '@shared/store';

export function useCalendarNavigation() {
  const { i18n } = useTranslation();
  const { currentView, selectedDate, setSelectedDate } = useStore();
  const locale = i18n.language === 'fr' ? fr : enUS;

  const navigate = (dir: 'prev' | 'next') => {
    const fn =
      dir === 'next'
        ? currentView === 'month' ? addMonths : currentView === 'week' ? addWeeks : addDays
        : currentView === 'month' ? subMonths : currentView === 'week' ? subWeeks : subDays;
    setSelectedDate(fn(selectedDate, 1));
  };

  const getPeriodLabel = () => {
    if (currentView === 'month')
      return format(selectedDate, 'MMMM yyyy', { locale });
    if (currentView === 'week') {
      const ws = startOfWeek(selectedDate, { weekStartsOn: 1 });
      const we = endOfWeek(selectedDate, { weekStartsOn: 1 });
      return `${format(ws, 'd', { locale })} – ${format(we, 'd MMMM yyyy', { locale })}`;
    }
    return format(selectedDate, 'EEEE d MMMM yyyy', { locale });
  };

  return { navigate, getPeriodLabel };
}
