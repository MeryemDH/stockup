/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiGetInternalUserById } from '../types';

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */
type GetInternalUserByIdParams = {
  userId: string;
};

type UseGetInternalUserByIdOptions = {
  userId: string;
  queryConfig?: QueryConfig<typeof getInternalUserByIdQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const getInternalUserById = (
  params: GetInternalUserByIdParams
): Promise<ApiGetInternalUserById> => {
  return apiClient.get(`/internal-users/${params.userId}`);
};

/* -------------------------------------------------------------------------- */
/*                                Query Options                               */
/* -------------------------------------------------------------------------- */
export const getInternalUserByIdQueryOptions = ({
  userId
}: GetInternalUserByIdParams) => {
  return queryOptions({
    queryKey: [queryKeys.internalUsers.getInternalUserById.key, userId],
    queryFn: () => getInternalUserById({ userId }),
    enabled: !!userId
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useGetInternalUserById = ({
  userId,
  queryConfig
}: UseGetInternalUserByIdOptions) => {
  return useQuery({
    ...getInternalUserByIdQueryOptions({ userId }),
    ...queryConfig
  });
};