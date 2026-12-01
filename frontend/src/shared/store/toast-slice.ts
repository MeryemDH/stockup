/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from '.';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const DURATION: Record<ToastType, number> = {
  success: 4000,
  error: 6000,
  warning: 5000,
  info: 4000
};

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */
export type TToastSlice = {
  toasts: ToastItem[];
  addToast: (t: Omit<ToastItem, 'id' | 'duration'> & { duration?: number }) => void;
  removeToast: (id: string) => void;
  removeAllToasts: () => void;
};

export const createToastSlice: StateCreator<
  TStore,
  [['zustand/devtools', never], ['zustand/immer', never], ['zustand/persist', unknown]],
  [],
  TToastSlice
> = (set): TToastSlice => ({
  toasts: [],

  addToast: (t) => {
    const id = crypto.randomUUID();
    const duration = t.duration ?? DURATION[t.type];

    set((s) => {
      s.toasts = [...s.toasts, { ...t, id, duration }].slice(-5);
    });

    setTimeout(() => {
      set((s) => {
        s.toasts = s.toasts.filter((x) => x.id !== id);
      });
    }, duration + 400);
  },

  removeToast: (id) =>
    set((s) => {
      s.toasts = s.toasts.filter((x) => x.id !== id);
    }),

  removeAllToasts: () =>
    set((s) => {
      s.toasts = [];
    })
});