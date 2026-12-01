/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { StateCreator } from 'zustand';
import { TStore } from './';
import { User } from '@shared/types/user';
import { apiClient } from '@lib/api-client';
import { CryptoJs } from '@shared/helpers/crypto-js.helper';

/* -------------------------------------------------------------------------- */
/*                                   Slice                                    */
/* -------------------------------------------------------------------------- */
const cryptoJs = new CryptoJs();

type TSignInArgs = {
  accessToken: string;
  data: Omit<User, 'id'>;
};

export type TAuthSlice = {
  _isHydrated: boolean;
  _setHydrated: () => void;
  authenticatedUser: string | null;
  signIn: (args: TSignInArgs) => Promise<void>;
  getAuthAccessToken: () => Promise<string | null>;
  setAuthAccessToken: (accessToken: string) => Promise<void>;
  getAuthId: () => Promise<string | null>;
  getSession: () => Promise<User | null>;
  updateSession: (data: User) => Promise<void>;
  signOut: () => Promise<void>;
  getUser: () => Promise<Omit<User, 'id'> | null>;
  clearAuth: () => Promise<void>;
};

export type TPersistedAuthSlice = Pick<TAuthSlice, 'authenticatedUser'>;

export const createAuthSlice: StateCreator<
  TStore,
  [['zustand/persist', unknown]],
  [],
  TAuthSlice
> = (set, get): TAuthSlice => ({
  _isHydrated: false,
  _setHydrated: () => set({ _isHydrated: true }),

  authenticatedUser: null,

  signIn: async ({ accessToken, data }) => {
    const authenticatedUser = await cryptoJs.encrypt({
      data: { accessToken, data }
    });

    set({ authenticatedUser });
  },

  getAuthAccessToken: async () => {
    const { authenticatedUser } = get();
    if (!authenticatedUser) return null;

    try {
      const { accessToken } = await cryptoJs.decrypt({
        ciphertext: authenticatedUser
      });

      return accessToken;
    } catch (error) {
      console.error('Error decrypting access token:', error);
      return null;
    }
  },

  setAuthAccessToken: async (accessToken) => {
    const { authenticatedUser } = get();
    if (!authenticatedUser) return;

    try {
      const decrypted = await cryptoJs.decrypt({
        ciphertext: authenticatedUser
      });

      const updated = await cryptoJs.encrypt({
        data: { ...decrypted, accessToken }
      });

      set({ authenticatedUser: updated });
    } catch (error) {
      console.error('Error updating access token:', error);
    }
  },

  getAuthId: async () => {
    const { authenticatedUser } = get();
    if (!authenticatedUser) return null;

    try {
      const { authId } = await cryptoJs.decrypt({
        ciphertext: authenticatedUser
      });

      return authId;
    } catch (error) {
      console.error('Error decrypting auth ID:', error);
      return null;
    }
  },

  getSession: async () => {
    const { authenticatedUser } = get();
    if (!authenticatedUser) return null;

    try {
      const { data } = await cryptoJs.decrypt({
        ciphertext: authenticatedUser
      });

      return data;
    } catch (error) {
      console.error('Error decrypting session data:', error);
      return null;
    }
  },

  updateSession: async (data) => {
    const accessToken = await get().getAuthAccessToken();
    const authId = await get().getAuthId();

    if (!accessToken || !authId) return;

    const authenticatedUser = await cryptoJs.encrypt({
      data: { accessToken, authId, data }
    });

    set({ authenticatedUser });
  },

  signOut: async () => {
    try {
      await apiClient.post('/auth/sign-out');
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      set({ authenticatedUser: null });
    }
  },

  getUser: async () => {
    const { authenticatedUser } = get();
    if (!authenticatedUser) return null;

    try {
      const { data } = await cryptoJs.decrypt({
        ciphertext: authenticatedUser
      });

      return data;
    } catch (error) {
      console.error('Error decrypting user data:', error);
      return null;
    }
  },

  clearAuth: async () => {
    set({ authenticatedUser: null });
  }
});

// Persist State
export const partializeAuthSlice = (s: TAuthSlice): TPersistedAuthSlice => ({
  authenticatedUser: s.authenticatedUser
});
