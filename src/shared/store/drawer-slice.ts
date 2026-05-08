/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from './';
import type { Promo } from '@shared/types/promo.types';
import type { MobileProductNode } from '@features/discounts/api/get-mobile-products';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type UserDrawerKey = `userDrawer-${string}` | 'userDrawer-new';
export type CustomerDrawerKey = `customerDrawer-${string}` | 'customerDrawer';
export type ProductDrawerKey = `productDrawer-${string}` | 'productDrawer-new';
export type CategoryDrawerKey =
  | `categoryDrawer-${string}`
  | 'categoryDrawer-new';
export type DiscountDrawerKey =
  | `discountDrawer-${string}`
  | 'discountDrawer-new';

export type DrawerKey =
  | UserDrawerKey
  | CategoryDrawerKey
  | ProductDrawerKey
  | CustomerDrawerKey
  | DiscountDrawerKey;

export type TDrawerSlice = {
  drawer: DrawerKey | null;
  openDrawer: (key: DrawerKey) => void;
  closeDrawer: () => void;

  // Discount drawer
  discountDrawerMode: 'create' | 'edit';
  selectedPromo: Promo | null;
  discountDrawerProducts: MobileProductNode[];
  openDiscountDrawer: (mode: 'create' | 'edit', promo?: Promo | null) => void;
  setDiscountDrawerProducts: (products: MobileProductNode[]) => void;
};

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */
export const createDrawerSlice: StateCreator<TStore, [], [], TDrawerSlice> = (
  set
) => ({
  drawer: null,
  openDrawer: (key) => set({ drawer: key }),
  closeDrawer: () => set({ drawer: null }),

  // Discount drawer
  discountDrawerMode: 'create',
  selectedPromo: null,
  discountDrawerProducts: [],
  openDiscountDrawer: (mode, promo = null) =>
    set({
      drawer: promo ? `discountDrawer-${promo.id}` : 'discountDrawer-new',
      discountDrawerMode: mode,
      selectedPromo: promo,
      discountDrawerProducts: promo?.selectedProducts ?? []
    }),
  setDiscountDrawerProducts: (products) =>
    set({ discountDrawerProducts: products })
});
