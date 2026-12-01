import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { env } from '@configs/env';
import { apiClient } from '@lib/api-client';
import { useStore } from '@shared/store';
import { queryKeys } from '@shared/constants/query-keys';

const RECONNECT_DELAY_MS = 5_000;

/**
 * Opens an SSE connection to /notifications/stream and invalidates
 * the notification queries whenever a new event arrives.
 * Reconnects automatically on connection loss.
 */
export function useNotificationStream() {
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;

    const invalidate = () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.notifications.getNotifications.key]
      });
      queryClient.invalidateQueries({
        queryKey: [queryKeys.notifications.getUnreadCount.key]
      });
    };

    const connect = async () => {
      if (!useStore.getState()._isHydrated) {
        await Promise.race([
          new Promise<void>((resolve) => {
            const unsub = useStore.subscribe((state) => {
              if (state._isHydrated) { unsub(); resolve(); }
            });
          }),
          new Promise<void>((resolve) => setTimeout(resolve, 1000))
        ]);
      }

      const token = await useStore.getState().getAuthAccessToken();
      if (!token || !active) return;

      controller = new AbortController();

      try {
        const response = await fetch(
          `${env.StockUp.api.baseUrl}/notifications/stream`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal
          }
        );

        if (!response.ok || !response.body) {
          if (response.status === 401) {
            // Token expired — trigger refresh via interceptor, then reconnect
            try { await apiClient.get('/notifications/unread-count'); } catch { /* ignore */ }
          }
          if (active) setTimeout(connect, RECONNECT_DELAY_MS);
          return;
        }

        // Flush any notifications missed during the (re)connection gap
        invalidate();

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (active) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            if (line.startsWith('data:')) {
              invalidate();
            }
          }
        }
      } catch {
        // aborted or network error — reconnect if still active
      }

      if (active) {
        setTimeout(connect, RECONNECT_DELAY_MS);
      }
    };

    connect();

    return () => {
      active = false;
      controller?.abort();
    };
  }, [queryClient]);
}
