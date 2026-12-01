/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from './';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type UserDrawerKey = `userDrawer-${string}` | 'userDrawer-new';
export type CustomerDrawerKey = `customerDrawer-${string}` | 'customerDrawer';
export type ProductDrawerKey = `productDrawer-${string}` | 'productDrawer-new';
export type CategoryDrawerKey =
  `categoryDrawer-${string}` | 'categoryDrawer-new';
export type DiscountDrawerKey =
  `discountDrawer-${string}` | 'discountDrawer-new';

export type OrderStatusDrawerKey = `orderStatusDrawer-${string}`;

export type CustomNotifDrawerKey =
  'customNotifDrawer-new' | `customNotifDrawer-${string}`;

export type HomeBannerDrawerKey =
  'homeBannerDrawer-new' | `homeBannerDrawer-${string}`;

export type DrawerKey =
  | UserDrawerKey
  | CategoryDrawerKey
  | ProductDrawerKey
  | CustomerDrawerKey
  | DiscountDrawerKey
  | OrderStatusDrawerKey
  | CustomNotifDrawerKey
  | HomeBannerDrawerKey;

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
