import { useInfiniteQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import { RecentActivityResponse } from '../types';

export const getRecentActivity = (limit: number, page: number): Promise<RecentActivityResponse> =>
  apiClient.get('/dashboard/recent-activity', { params: { limit, page } });

export const useRecentActivity = (limit = 15) =>
  useInfiniteQuery({
    queryKey: [queryKeys.dashboard.recentActivity.key, limit],
    queryFn: ({ pageParam = 1 }) => getRecentActivity(limit, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (last, _, lastPageParam) =>
      last.data.hasNextPage ? (lastPageParam as number) + 1 : undefined,
  });

