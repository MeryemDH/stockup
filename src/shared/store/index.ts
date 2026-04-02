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
import {TSharedSlice, createSharedSlice, partializeSharedSlice} from './shared.slice.ts';

import applyTheme from '@shared/helpers/apply-theme.helper.ts';
import { createModalSlice, TModalSlice } from './modal-slice.ts';
/* -------------------------------------------------------------------------- */
/*                                   Store                                    */
/* -------------------------------------------------------------------------- */
export type TStore = TAuthSlice & TToastSlice & TSharedSlice & TModalSlice ;

export const useStore = create<TStore>()(
  devtools(
    immer(
      persist(
        (...a) => ({
          ...createAuthSlice(...a),
          ...createToastSlice(...a),
          ...createSharedSlice(...a),
          ...createModalSlice(...a)
        }),
        {
          name: 'persist-stockup-store',
          storage: createJSONStorage(() => localStorage),
          partialize: (s: TStore) => ({
            ...partializeAuthSlice(s),
            ...partializeSharedSlice(s),
          }),
          onRehydrateStorage: () => (state) => {
            if (state) applyTheme(state.theme);
          }
        }
      )
    )
  )
);
