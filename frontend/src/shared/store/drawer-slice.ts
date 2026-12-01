/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from './';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type UserDrawerKey = `userDrawer-${string}` | 'userDrawer-new';
export type ProductDrawerKey = `productDrawer-${string}` | 'productDrawer-new';
export type CategoryDrawerKey =
  | `categoryDrawer-${string}`
  | 'categoryDrawer-new';

export type DrawerKey = UserDrawerKey | CategoryDrawerKey | ProductDrawerKey;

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
