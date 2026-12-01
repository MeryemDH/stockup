import { StateCreator } from 'zustand';
import { TStore } from '.';
import applyTheme from '@shared/helpers/apply-theme.helper';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type TSharedSlice = {
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  language: 'fr' | 'en';
  toggleTheme: () => void;
  setTheme: (t: 'light' | 'dark') => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setLanguage: (lang: 'fr' | 'en') => void;
};

export type TPersistedSharedSlice = Pick<
  TSharedSlice,
  'theme' | 'sidebarCollapsed' | 'language'
>;

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */

export const createSharedSlice: StateCreator<
  TStore,
  [['zustand/persist', unknown]],
  [],
  TSharedSlice
> = (set): TSharedSlice => ({
  theme: 'dark',
  sidebarCollapsed: false,
  language: 'fr',

  toggleTheme: () =>
    set((s) => {
      const next = s.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      return { theme: next };
    }),

  setTheme: (t) => {
    applyTheme(t);
    set({ theme: t });
  },

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  setLanguage: (language) => set({ language })
});

/* -------------------------------------------------------------------------- */
/*                                  Partialize                                */
/* -------------------------------------------------------------------------- */

export const partializeSharedSlice = (
  s: TSharedSlice
): TPersistedSharedSlice => ({
  theme: s.theme,
  sidebarCollapsed: s.sidebarCollapsed,
  language: s.language
});
