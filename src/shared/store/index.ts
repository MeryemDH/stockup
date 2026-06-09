/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

import {
  TAuthSlice,
  createAuthSlice,
  partializeAuthSlice
} from './auth-slice.ts';
import { TToastSlice, createToastSlice } from './toast-slice.ts';
import {
  TSharedSlice,
  createSharedSlice,
  partializeSharedSlice
} from './shared.slice.ts';

import applyTheme from '@shared/helpers/apply-theme.helper.ts';
import { createModalSlice, TModalSlice } from './modal-slice.ts';
import { TDrawerSlice, createDrawerSlice } from './drawer-slice.ts';
import { TCalendarSlice, createCalendarSlice } from './calandar-slice.ts';

/* -------------------------------------------------------------------------- */
/*                                   Store                                    */
/* -------------------------------------------------------------------------- */
export type TStore = TAuthSlice &
  TToastSlice &
  TSharedSlice &
  TModalSlice &
  TDrawerSlice &
  TCalendarSlice;

export const useStore = create<TStore>()(
  devtools(
    immer(
      persist(
        (...a) => ({
          ...createAuthSlice(...a),
          ...createToastSlice(...a),
          ...createSharedSlice(...a),
          ...createModalSlice(...a),
          ...createDrawerSlice(...a),
          ...createCalendarSlice(...a)
        }),
        {
          name: 'persist-stockup-store',
          storage: createJSONStorage(() => localStorage),
          partialize: (s: TStore) => ({
            ...partializeAuthSlice(s),
            ...partializeSharedSlice(s)
          }),
          onRehydrateStorage: () => (state) => {
            if (state) {
              applyTheme(state.theme);
              state._setHydrated();
            }
          }
        }
      )
    )
  )
);
