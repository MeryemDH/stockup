/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

import { TAuthSlice, createAuthSlice, partializeAuthSlice } from './auth-slice.ts';
import { TToastSlice, createToastSlice } from './toast-slice.ts';

/* -------------------------------------------------------------------------- */
/*                                   Store                                    */
/* -------------------------------------------------------------------------- */
export type TStore = TAuthSlice & TToastSlice;

export const useStore = create<TStore>()(
  devtools(
    immer(
      persist(
        (...a) => ({
          ...createAuthSlice(...a),
          ...createToastSlice(...a)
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