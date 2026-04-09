/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { StateCreator } from 'zustand';
import { TStore } from '.';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type ModalKey = `deleteCategory-${string}` | 'signOut';

export type TModalSlice = {
  modal: ModalKey | null;
  openModal: (key: ModalKey) => void;
  closeModal: () => void;
  isModalOpen: (key: ModalKey) => boolean;
}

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
