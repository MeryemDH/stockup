/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { env } from '@configs/env';
import Axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useStore } from '@shared/store';
import { User } from '@shared/types/user';
import { handleApiError } from '@shared/helpers/error-message.helper';

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */
type RefreshTokensResponse = {
  success: boolean;
  statusCode: number;
  data: { accessToken: string; user: User };
};

let isRefreshing = false;

let failedRequestsQueue: {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}[] = [];

export const apiClient = Axios.create({
  baseURL: env.StockUp.api.baseUrl,
  withCredentials: true
});

const processQueue = (error: unknown, token: string | null = null) => {
  failedRequestsQueue.forEach((p) => {
    if (error) p.reject(error);
    else if (token) p.resolve(token);
  });
  failedRequestsQueue = [];
};

const AUTH_ROUTES = ['/sign-in', '/auth/refresh-tokens', '/auth/sign-out'];
const isAuthRoute = (url?: string) =>
  AUTH_ROUTES.some((route) => url?.includes(route));

const REFRESH_ROUTE = '/auth/refresh-tokens';
const isRefreshRoute = (url?: string) => url?.includes(REFRESH_ROUTE);

// ─── Request interceptor ──────────────────────────────────────────────────────
apiClient.interceptors.request.use(
  async (config) => {
    // Block until Zustand persist has rehydrated from localStorage.
    // Without this, queries that fire on mount send requests before the stored
    // access token is available, producing spurious 401s.
    if (!useStore.getState()._isHydrated) {
      await Promise.race([
        new Promise<void>((resolve) => {
          const unsubscribe = useStore.subscribe((state) => {
            if (state._isHydrated) {
              unsubscribe();
              resolve();
            }
          });
        }),
        new Promise<void>((resolve) => setTimeout(resolve, 1000))
      ]);
    }

    const accessToken = await useStore.getState().getAuthAccessToken();

    // Keep refresh strictly cookie-based (web). Some backends accept a refresh token
    // from the Authorization header for mobile; we avoid sending any bearer header
    // during refresh unless explicitly doing a mobile flow.
    if (accessToken && !isRefreshRoute(config.url)) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }

    config.headers['Content-Type'] =
      config.data instanceof FormData
        ? 'multipart/form-data'
        : 'application/json';

    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response.data,

  async (error) => {
    const originalRequest: InternalAxiosRequestConfig & { _retry?: boolean } =
      error.config;

    if (error.code === 'ERR_NETWORK') {
      return Promise.reject({ status: 'ERR_NETWORK', type: 'ERR_NETWORK' });
    }

    if (isAuthRoute(originalRequest?.url)) {
      const data = error.response?.data;
      // Don't show error toasts for background refresh failures — the user will
      // be redirected silently. Only surface errors for explicit user actions
      // (sign-in, sign-out).
      if (data?.error && !isRefreshRoute(originalRequest?.url)) {
        handleApiError(data);
      }
      return Promise.reject(error.response?.data ?? error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedRequestsQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshed = (await apiClient.post(
          '/auth/refresh-tokens',
          {}
        )) as RefreshTokensResponse;

        //console.log('[REFRESH] response:', refreshed);
        //console.log('[REFRESH] accessToken:', refreshed?.data?.accessToken);
        const { accessToken, user } = refreshed.data;

        // Always re-hydrate the store from the refresh response so the new
        // access token is saved even if the existing encrypted payload can't
        // be decrypted (e.g. after a key rotation or corrupted localStorage).
        await useStore.getState().signIn({ accessToken, data: user });

        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
        processQueue(null, accessToken);

        return await apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        await useStore.getState().signOut();

        if (
          window.location.pathname !== '/sign-in' &&
          window.location.pathname !== '/forgot-password'
        ) {
          localStorage.removeItem('user');
          window.location.href = '/sign-in';
        }

        return Promise.reject(
          refreshError instanceof AxiosError
            ? (refreshError.response?.data ?? refreshError)
            : refreshError
        );
      } finally {
        isRefreshing = false;
      }
    }

    const data = error.response?.data;
    if (data?.error) {
      handleApiError(data);
      return Promise.reject(data);
    }

    return Promise.reject(data ?? error);
  }
);
