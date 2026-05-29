import { useInfiniteQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                         General recent activity types                      */
/* -------------------------------------------------------------------------- */
export type ActivityType = 'NEW_ORDER' | 'NEW_CUSTOMER' | 'ORDER_STATUS_CHANGED';
export type ActorType = 'CUSTOMER' | 'SUPPORT' | 'ADMIN';

export type ActivityItem = {
  type: ActivityType;
  actorType: ActorType;
  username: string;
  userId: string;
  orderId?: string;
  orderNumber?: string;
  orderStatus?: string;
  createdAt: string;
};

/* -------------------------------------------------------------------------- */
/*                        User-specific activity types                        */
/* -------------------------------------------------------------------------- */
export type UserActivityType =
  | 'CREATED_PRODUCT'
  | 'UPDATED_PRODUCT'
  | 'CREATED_CATEGORY'
  | 'UPDATED_CATEGORY'
  | 'CREATED_DISCOUNT'
  | 'UPDATED_DISCOUNT';

export type UserActivityItem = {
  type: UserActivityType;
  entityId: string;
  entityName: string;
  createdAt: string;
};

/* -------------------------------------------------------------------------- */
/*                         General recent activity API                        */
/* -------------------------------------------------------------------------- */
type RecentActivityResponse = { data: { items: ActivityItem[]; hasNextPage: boolean } };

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

/* -------------------------------------------------------------------------- */
/*                        User-specific activity API                          */
/* -------------------------------------------------------------------------- */
type UserActivityResponse = { data: { items: UserActivityItem[]; hasNextPage: boolean } };

export const getUserActivity = (
  userId: string,
  limit: number,
  page: number,
): Promise<UserActivityResponse> =>
  apiClient.get(`/dashboard/user-activity/${userId}`, { params: { limit, page } });

export const useUserActivity = (userId: string, limit = 15) =>
  useInfiniteQuery({
    queryKey: [queryKeys.dashboard.recentActivity.key, 'user', userId, limit],
    queryFn: ({ pageParam = 1 }) => getUserActivity(userId, limit, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (last, _, lastPageParam) =>
      last.data.hasNextPage ? (lastPageParam as number) + 1 : undefined,
    enabled: !!userId,
  });
