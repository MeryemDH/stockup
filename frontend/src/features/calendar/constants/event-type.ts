/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { EventStatus, EventType } from '@shared/types/calandar';

/************************************Event Type Config****************************** */
const EVENT_TYPE_CONFIG: Record<
  EventType,
  {
    labelKey: string;
    color: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    icon: string;
  }
> = {
  DELIVERY: {
    labelKey: 'calendar.types.DELIVERY',
    color: '#6366F1',
    bgClass: 'bg-indigo-500/20',
    textClass: 'text-indigo-300',
    borderClass: 'border-indigo-500/40',
    icon: 'Truck'
  },
  PROMOTION: {
    labelKey: 'calendar.types.PROMOTION',
    color: '#f97316',
    bgClass: 'bg-orange-500/20',
    textClass: 'text-orange-700 dark:text-orange-400',
    borderClass: 'border-orange-600/50 dark:border-orange-500/40',
    icon: 'Tag'
  },
  NOTIFICATION: {
    labelKey: 'calendar.types.NOTIFICATION',
    color: '#06B6D4',
    bgClass: 'bg-cyan-500/20',
    textClass: 'text-cyan-700 dark:text-cyan-400',
    borderClass: 'border-cyan-600/50 dark:border-cyan-500/40',
    icon: 'Bell'
  }
};

const EVENT_STATUS_CONFIG: Record<
  EventStatus,
  { labelKey: string; color: string; bgClass: string; textClass: string }
> = {
  PLANNED: {
    labelKey: 'calendar.statuses.PLANNED',
    color: 'blue',
    bgClass: 'bg-blue-500/20',
    textClass: 'text-blue-300'
  },
  IN_PROGRESS: {
    labelKey: 'calendar.statuses.IN_PROGRESS',
    color: 'amber',
    bgClass: 'bg-amber-500/20',
    textClass: 'text-amber-300'
  },
  COMPLETED: {
    labelKey: 'calendar.statuses.COMPLETED',
    color: 'emerald',
    bgClass: 'bg-emerald-500/20',
    textClass: 'text-emerald-300'
  },
  CANCELLED: {
    labelKey: 'calendar.statuses.CANCELLED',
    color: 'rose',
    bgClass: 'bg-rose-500/20',
    textClass: 'text-rose-300'
  }
};

const EVENT_TYPE_COLORS: Record<string, string> = {
  DELIVERY: 'hsl(217 91% 60%)',
  PROMOTION: 'var(--primary)',
  RESTOCK: 'hsl(142 71% 45%)',
  NOTIFICATION: 'hsl(189 94% 43%)'
};
export { EVENT_TYPE_CONFIG, EVENT_STATUS_CONFIG, EVENT_TYPE_COLORS };
