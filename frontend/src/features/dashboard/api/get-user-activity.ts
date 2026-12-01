/* -------------------------------------------------------------------------- */
/*                        User-specific activity API                          */
/* -------------------------------------------------------------------------- */

import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import { useInfiniteQuery } from '@tanstack/react-query';
import { UserActivityResponse } from '../types';

export const getUserActivity = (
  userId: string,
  limit: number,
  page: number
): Promise<UserActivityResponse> =>
  apiClient.get(`/dashboard/user-activity/${userId}`, {
    params: { limit, page }
  });

export const useUserActivity = (userId: string, limit = 15) =>
  useInfiniteQuery({
    queryKey: [queryKeys.dashboard.recentActivity.key, 'user', userId, limit],
    queryFn: ({ pageParam = 1 }) =>
      getUserActivity(userId, limit, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (last, _, lastPageParam) =>
      last.data.hasNextPage ? (lastPageParam as number) + 1 : undefined,
    enabled: !!userId
  });
