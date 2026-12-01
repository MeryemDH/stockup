import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                         General recent activity types                      */
/* -------------------------------------------------------------------------- */
export type ActivityType = 'NEW_ORDER' | 'NEW_CUSTOMER' | 'ORDER_STATUS_CHANGED';
export type ActorType = 'CUSTOMER' | 'SUPPORT';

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
type RecentActivityResponse = { data: { items: ActivityItem[] } };

export const getRecentActivity = (limit = 15): Promise<RecentActivityResponse> =>
  apiClient.get('/dashboard/recent-activity', { params: { limit } });

export const recentActivityQueryOptions = (limit = 15) =>
  queryOptions({
    queryKey: [queryKeys.dashboard.recentActivity.key, limit],
    queryFn: () => getRecentActivity(limit),
  });

type UseRecentActivityOptions = {
  limit?: number;
  queryConfig?: QueryConfig<typeof recentActivityQueryOptions>;
};

export const useRecentActivity = ({
  limit = 15,
  queryConfig,
}: UseRecentActivityOptions = {}) =>
  useQuery({ ...recentActivityQueryOptions(limit), ...queryConfig });

/* -------------------------------------------------------------------------- */
/*                        User-specific activity API                          */
/* -------------------------------------------------------------------------- */
type UserActivityResponse = { data: { items: UserActivityItem[] } };

export const getUserActivity = (
  userId: string,
  limit = 15,
): Promise<UserActivityResponse> =>
  apiClient.get(`/dashboard/user-activity/${userId}`, { params: { limit } });

export const userActivityQueryOptions = (userId: string, limit = 15) =>
  queryOptions({
    queryKey: [queryKeys.dashboard.recentActivity.key, 'user', userId, limit],
    queryFn: () => getUserActivity(userId, limit),
    enabled: !!userId,
  });

type UseUserActivityOptions = {
  userId: string;
  limit?: number;
  queryConfig?: QueryConfig<typeof userActivityQueryOptions>;
};

export const useUserActivity = ({
  userId,
  limit = 15,
  queryConfig,
}: UseUserActivityOptions) =>
  useQuery({ ...userActivityQueryOptions(userId, limit), ...queryConfig });
