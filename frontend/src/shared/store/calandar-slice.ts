import { StateCreator } from 'zustand';
import { TStore } from '.';
import type { CalendarViewType, EventType } from '@shared/types/calandar';
import { CustomNotificationStatus, DiscountStatus, OrderStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type TCalendarSlice = {
  currentView: CalendarViewType;
  selectedDate: Date;
  activeFilters: EventType[];
  activeOrderStatusFilters: OrderStatus[];
  activePromotionStatusFilters: (DiscountStatus.SCHEDULED | DiscountStatus.ACTIVE)[];
  activeNotificationStatusFilters: CustomNotificationStatus[];
  setView: (view: CalendarViewType) => void;
  setSelectedDate: (date: Date) => void;
  toggleFilter: (type: EventType) => void;
  toggleOrderStatusFilter: (status: OrderStatus) => void;
  togglePromotionStatusFilter: (status: DiscountStatus.SCHEDULED | DiscountStatus.ACTIVE) => void;
  toggleNotificationStatusFilter: (status: CustomNotificationStatus) => void;
};

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */

export const createCalendarSlice: StateCreator<TStore, [], [], TCalendarSlice> = (
  set
) => ({
  currentView: 'month',
  selectedDate: new Date(),
  activeFilters: ['ORDER', 'PROMOTION', 'NOTIFICATION'],
  activeOrderStatusFilters: [
    OrderStatus.PENDING,
    OrderStatus.CONFIRMED,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
    OrderStatus.CANCELLED,
    OrderStatus.REFUNDED,
  ],
  activePromotionStatusFilters: [
    DiscountStatus.SCHEDULED,
    DiscountStatus.ACTIVE,
  ],
  activeNotificationStatusFilters: [
    CustomNotificationStatus.SCHEDULED,
    CustomNotificationStatus.SENT,
  ],

  setView: (currentView) => set({ currentView }),
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  toggleFilter: (type) =>
    set((s) => ({
      activeFilters: s.activeFilters.includes(type)
        ? s.activeFilters.filter((f) => f !== type)
        : [...s.activeFilters, type],
    })),
  toggleOrderStatusFilter: (status) =>
    set((s) => ({
      activeOrderStatusFilters: s.activeOrderStatusFilters.includes(status)
        ? s.activeOrderStatusFilters.filter((f) => f !== status)
        : [...s.activeOrderStatusFilters, status],
    })),
  togglePromotionStatusFilter: (status) =>
    set((s) => ({
      activePromotionStatusFilters: s.activePromotionStatusFilters.includes(status)
        ? s.activePromotionStatusFilters.filter((f) => f !== status)
        : [...s.activePromotionStatusFilters, status],
    })),
  toggleNotificationStatusFilter: (status) =>
    set((s) => ({
      activeNotificationStatusFilters: s.activeNotificationStatusFilters.includes(status)
        ? s.activeNotificationStatusFilters.filter((f) => f !== status)
        : [...s.activeNotificationStatusFilters, status],
    })),
});
