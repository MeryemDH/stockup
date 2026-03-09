import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

import {
  TAuthSlice,
  createAuthSlice,
  partializeAuthSlice
} from './auth-slice.ts';

export type TStore = TAuthSlice;

export const useStore = create<TStore>()(
  devtools(
    immer(
      persist(
        (...a) => ({
          ...createAuthSlice(...a)
        }),
        {
          name: 'persist-stockup-store',
          storage: createJSONStorage(() => localStorage),
          partialize: (s: TStore) => ({
            ...partializeAuthSlice(s)
          })
        }
      )
    )
  )
);
