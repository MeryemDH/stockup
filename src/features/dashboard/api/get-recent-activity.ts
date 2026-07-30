/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useInfiniteQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import { RecentActivityResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getRecentActivity = (
  limit: number,
  page: number,
  month?: number,
  year?: number,
): Promise<RecentActivityResponse> =>
  apiClient.get('/dashboard/recent-activity', {
    params: { limit, page, ...(month ? { month, year } : {}) },
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useRecentActivity = (
  limit = 15,
  month?: number,
  year?: number,
) =>
  useInfiniteQuery({
    queryKey: [queryKeys.dashboard.recentActivity.key, limit, month, year],
    queryFn: ({ pageParam = 1 }) =>
      getRecentActivity(limit, pageParam as number, month, year),
    initialPageParam: 1,
    getNextPageParam: (last, _, lastPageParam) =>
      last.data.hasNextPage ? (lastPageParam as number) + 1 : undefined,
  });
