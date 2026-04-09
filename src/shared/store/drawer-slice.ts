/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from './';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type DrawerKey = `categoryDrawer-${string}` | 'categoryDrawer-new';

export type TDrawerSlice = {
  drawer: DrawerKey | null;
  openDrawer: (key: DrawerKey) => void;
  closeDrawer: () => void;
};

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */
export const createDrawerSlice: StateCreator<TStore, [], [], TDrawerSlice> = (
  set
) => ({
  drawer: null,

  openDrawer: (key) => set({ drawer: key }),
  closeDrawer: () => set({ drawer: null })
});
