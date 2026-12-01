/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Libs Dependencies
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { ApiGetInternalUsers } from '../types';
import { QueryConfig } from '@lib/react-query';

// Schemas
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { UserAccountStatus, UserRole } from '@shared/types/enum';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getInternalUsersQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(INITIAL_PAGE),
  limit: limitQueryParamSchema.default(PAGE_SIZES[0]),
  role: z.enum([UserRole.ADMIN, UserRole.SUPPORT]).optional(),
  accountStatus: z
    .enum([UserAccountStatus.ACTIVE, UserAccountStatus.INACTIVE])
    .optional(),
  search: z.string().optional()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                            */
/* -------------------------------------------------------------------------- */
export type GetInternalUsersQueryParamsInput = z.infer<
  typeof getInternalUsersQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getInternalUsers = (
  params: GetInternalUsersQueryParamsInput
): Promise<ApiGetInternalUsers> => {
  const normalized = getInternalUsersQueryParamsSchema.parse(params);

  return apiClient.get('/internal-users', { params: normalized });
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type GetInternalUsersQueryOptionsParams = {
  queryParamsInput?: Partial<GetInternalUsersQueryParamsInput>;
};

type UseGetInternalUsersOptions = {
  queryParamsInput?: Partial<GetInternalUsersQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getInternalUsersQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                          Query Options                                     */
/* -------------------------------------------------------------------------- */
export const getInternalUsersQueryOptions = ({
  queryParamsInput = {}
}: GetInternalUsersQueryOptionsParams) => {
  const normalized = getInternalUsersQueryParamsSchema.parse(queryParamsInput);
  const key = [queryKeys.internalUsers.getInternalUsers.key, normalized];

  return queryOptions({
    queryKey: key,
    queryFn: () => getInternalUsers(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetInternalUsers = ({
  queryParamsInput,
  queryConfig
}: UseGetInternalUsersOptions = {}) => {
  return useQuery({
    ...getInternalUsersQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
};
