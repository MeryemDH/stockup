/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { env } from '@configs/env';
import Axios, { AxiosError } from 'axios';
import { useStore } from '@shared/store';

// Types
import { User } from '@shared/types/user';

// Helpers
import { handleApiError } from '@shared/helpers/error-message.helper';

/* -------------------------------------------------------------------------- */
/*                                    Lib                                     */
/* -------------------------------------------------------------------------- */

// Track if a token refresh is in progress
let isRefreshing = false;

// Queue of failed requests to retry after token refresh
let failedRequestsQueue: {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}[] = [];

export const apiClient = Axios.create({
  baseURL: env.StockUp.api.baseUrl,
  withCredentials: true
});

// Process the queue of failed requests with the new token
const processQueue = (error: unknown, token: string | null = null) => {
  failedRequestsQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });

  failedRequestsQueue = [];
};

apiClient.interceptors.request.use(
  async (config) => {
    const accessToken = await useStore.getState().getAuthAccessToken();

    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }

    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
    } else {
      config.headers['Content-Type'] = 'application/json';
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.code === 'ERR_NETWORK') {
      return Promise.reject({
        status: 'ERR_NETWORK',
        type: 'ERR_NETWORK'
      });
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedRequestsQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      const authRoutes = [
        '/sign-in',
        '/auth/refresh-tokens'
      ];
      const isAuthRoute = authRoutes.some((route) =>
        originalRequest.url.includes(route)
      );

      if (isAuthRoute) {
        return Promise.reject(error.response?.data || error);
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await apiClient.post('/auth/refresh-tokens', {});

        const { data } = response;
        const accessToken = data.accessToken;

        const userData = await useStore.getState().getUser();

        if (userData) {
          await useStore.getState().signIn({
            accessToken,
            data: userData as Omit<User, 'id'>
          });
        } else {
          await useStore.getState().setAuthAccessToken(accessToken);
        }

        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;

        processQueue(null, accessToken);

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        await useStore.getState().signOut();

        if (
          window.location.pathname !== '/auth' &&
          window.location.pathname !== '/auth/update_password'
        ) {
          localStorage.removeItem('user');
          window.location.href = '/auth';
        }

        const errorToReject =
          refreshError instanceof AxiosError
            ? refreshError.response?.data || refreshError
            : refreshError;

        return Promise.reject(errorToReject);
      } finally {
        isRefreshing = false;
      }
    }

    const data = error.response?.data;
    if (data && data.error) {
      handleApiError(data);
      return Promise.reject(error.response?.data);
    }

    return Promise.reject(error.response?.data || error);
  }
);
