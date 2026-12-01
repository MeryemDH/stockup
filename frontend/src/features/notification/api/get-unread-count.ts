import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { GetUnreadCountApiResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getUnreadCount = (): Promise<GetUnreadCountApiResponse> => {
  return apiClient.get('/notifications/unread-count');
};

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getUnreadCountQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.notifications.getUnreadCount.key],
    queryFn: getUnreadCount,
    refetchInterval: 30_000
  });

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseGetUnreadCountOptions = {
  queryConfig?: QueryConfig<typeof getUnreadCountQueryOptions>;
};

export const useGetUnreadCount = ({
  queryConfig
}: UseGetUnreadCountOptions = {}) =>
  useQuery({
    ...getUnreadCountQueryOptions(),
    ...queryConfig
  });
