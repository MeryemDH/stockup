/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import {
  limitQueryParamSchema,
  pageQueryParamSchema,
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { useInfiniteQuery } from '@tanstack/react-query';
import { UserActivityResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getUserActivityQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(15),
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetUserActivityQueryParamsInput = z.infer<
  typeof getUserActivityQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getUserActivity = (
  userId: string,
  limit: number,
  page: number
): Promise<UserActivityResponse> => {
  const params = getUserActivityQueryParamsSchema.parse({ limit, page });
  return apiClient.get(`/dashboard/user-activity/${userId}`, { params });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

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
