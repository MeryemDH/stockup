/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import type { EventType } from '@shared/types/calandar';
import { CustomNotificationStatus, DiscountStatus, OrderStatus } from '@shared/types/enum';
import {
  Tag,
  Truck,
  CircleCheck,
  PackageCheck,
  XCircle,
  RotateCcw,
  Hourglass,
  Bell,
  CalendarClock,
  Send,
  CalendarDays,
  CalendarRange,
  Clock
} from 'lucide-react';

import type { CalendarViewType } from '@shared/types/calandar';

/* ── Event type filter pills ──────────────────────────────────────────────── */
const FILTER_OPTIONS: {
  type: EventType;
  icon: React.ElementType;
  bgClass: string;
  textClass: string;
  borderClass: string;
}[] = [
  {
    type: 'ORDER',
    icon: Truck,
    bgClass: 'bg-indigo-500/20',
    textClass: 'text-indigo-700 dark:text-indigo-400',
    borderClass: 'border-indigo-600/50 dark:border-indigo-500/40'
  },
  {
    type: 'PROMOTION',
    icon: Tag,
    bgClass: 'bg-orange-500/20',
    textClass: 'text-orange-700 dark:text-orange-400',
    borderClass: 'border-orange-600/50 dark:border-orange-500/40'
  },
  {
    type: 'NOTIFICATION',
    icon: Bell,
    bgClass: 'bg-cyan-500/20',
    textClass: 'text-cyan-700 dark:text-cyan-400',
    borderClass: 'border-cyan-600/50 dark:border-cyan-500/40'
  }
];

/* ── Order status config ──────────────────────────────────────────────────── */
const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { bg: string; color: string; border: string; Icon: React.ElementType }
> = {
  [OrderStatus.PENDING]: {
    bg: 'rgba(245,158,11,0.15)',
    color: '#D97706',
    border: 'rgba(245,158,11,0.40)',
    Icon: Hourglass
  },
  [OrderStatus.CONFIRMED]: {
    bg: 'rgba(59,130,246,0.15)',
    color: '#3B82F6',
    border: 'rgba(59,130,246,0.40)',
    Icon: CircleCheck
  },
  [OrderStatus.SHIPPED]: {
    bg: 'rgba(139,92,246,0.15)',
    color: '#7C3AED',
    border: 'rgba(139,92,246,0.40)',
    Icon: Truck
  },
  [OrderStatus.DELIVERED]: {
    bg: 'rgba(34,197,94,0.15)',
    color: '#16A34A',
    border: 'rgba(34,197,94,0.40)',
    Icon: PackageCheck
  },
  [OrderStatus.CANCELLED]: {
    bg: 'rgba(239,68,68,0.15)',
    color: '#DC2626',
    border: 'rgba(239,68,68,0.40)',
    Icon: XCircle
  },
  [OrderStatus.REFUNDED]: {
    bg: 'rgba(156,163,175,0.15)',
    color: '#6B7280',
    border: 'rgba(156,163,175,0.40)',
    Icon: RotateCcw
  }
};

const ORDER_STATUS_OPTIONS = [
  OrderStatus.PENDING,
  OrderStatus.CONFIRMED,
  OrderStatus.SHIPPED,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
  OrderStatus.REFUNDED
];

/* ── Promotion status config ─────────────────────────────────────────────── */
const PROMO_STATUS_CONFIG: Record<
  DiscountStatus.SCHEDULED | DiscountStatus.ACTIVE,
  { bg: string; color: string; border: string; Icon: React.ElementType }
> = {
  [DiscountStatus.SCHEDULED]: {
    bg: 'rgba(99,102,241,0.15)',
    color: '#6366F1',
    border: 'rgba(99,102,241,0.40)',
    Icon: CalendarClock
  },
  [DiscountStatus.ACTIVE]: {
    bg: 'rgba(249,115,22,0.15)',
    color: '#ea580c',
    border: 'rgba(249,115,22,0.40)',
    Icon: Tag
  }
};

/* ── Notification status config ───────────────────────────────────────────── */
const NOTIF_STATUS_CONFIG: Record<
  CustomNotificationStatus.SCHEDULED | CustomNotificationStatus.SENT,
  { bg: string; color: string; border: string; Icon: React.ElementType }
> = {
  [CustomNotificationStatus.SCHEDULED]: {
    bg: 'rgba(6,182,212,0.15)',
    color: '#0E7490',
    border: 'rgba(6,182,212,0.40)',
    Icon: CalendarClock
  },
  [CustomNotificationStatus.SENT]: {
    bg: 'rgba(20,184,166,0.15)',
    color: '#0d9488',
    border: 'rgba(20,184,166,0.40)',
    Icon: Send
  }
};

/* ── Calendar view options ────────────────────────────────────────────────── */
const VIEW_OPTIONS: {
  value: CalendarViewType;
  icon: React.ElementType;
  labelKey: string;
}[] = [
  { value: 'month', icon: CalendarDays, labelKey: 'calendar.views.month' },
  { value: 'week', icon: CalendarRange, labelKey: 'calendar.views.week' },
  { value: 'day', icon: Clock, labelKey: 'calendar.views.day' }
];

export {
  FILTER_OPTIONS,
  ORDER_STATUS_CONFIG,
  ORDER_STATUS_OPTIONS,
  PROMO_STATUS_CONFIG,
  NOTIF_STATUS_CONFIG,
  VIEW_OPTIONS
};
