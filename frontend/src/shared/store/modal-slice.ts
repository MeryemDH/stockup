/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from '.';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
// Products
// - deleteProduct-<id>: confirm deletion for a single product
// - deleteProducts: confirm deletion for multiple selected products
export type ProductModalKey = `deleteProduct-${string}` | 'deleteProducts';

// Users
// - deleteUser-<id>: confirm deletion for a single user
// - deleteUsers: confirm deletion for multiple selected users
// - deactivateUser-<id>: confirm deactivation for a single user
// - userDrawer: create/edit user drawer
export type UserModalKey =
  | `deleteUser-${string}`
  | `deactivateUser-${string}`
  | 'deleteUsers'
  | 'userDrawer';

// Discounts
// - deleteDiscount-<id>: confirm deletion for a single discount
// - deleteDiscounts: confirm deletion for multiple selected discounts
export type DiscountModalKey = `deleteDiscount-${string}` | 'deleteDiscounts';

export type HomeBannerModalKey =
  `deleteHomeBanner-${string}` | 'deleteHomeBanners';

export type CustomNotifModalKey =
  | `deleteCustomNotif-${string}`
  | 'deleteCustomNotifs';

export type ModalKey =
  | `deleteCategory-${string}`
  | 'signOut'
  | 'orderThresholds'
  | ProductModalKey
  | UserModalKey
  | DiscountModalKey
  | CustomNotifModalKey
  | HomeBannerModalKey;
export type TModalSlice = {
  modal: ModalKey | null;
  openModal: (key: ModalKey) => void;
  closeModal: () => void;
  isModalOpen: (key: ModalKey) => boolean;
};

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */

export const createModalSlice: StateCreator<TStore, [], [], TModalSlice> = (
  set,
  get
) => ({
  modal: null,

  openModal: (key: ModalKey) => set({ modal: key }),

  closeModal: () => set({ modal: null }),

  isModalOpen: (key: ModalKey) => get().modal === key
});
