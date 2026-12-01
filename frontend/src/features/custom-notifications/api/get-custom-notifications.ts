import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { ApiGetCustomNotifications } from '../types';
import type { QueryConfig } from '@lib/react-query';
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { CustomNotificationStatus } from '@shared/types/enum';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getCustomNotificationsQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(INITIAL_PAGE),
  limit: limitQueryParamSchema.default(PAGE_SIZES[0]),
  status: z
    .enum([
      CustomNotificationStatus.SCHEDULED,
      CustomNotificationStatus.SENT,
      CustomNotificationStatus.FAILED
    ])
    .optional(),
  search: z.string().optional()
});

export type GetCustomNotificationsQueryParamsInput = z.infer<
  typeof getCustomNotificationsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getCustomNotifications = (
  params: GetCustomNotificationsQueryParamsInput
): Promise<ApiGetCustomNotifications> => {
  return apiClient.get('/custom-notifications', { params });
};

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetCustomNotificationsQueryOptionsParams = {
  queryParamsInput?: Partial<GetCustomNotificationsQueryParamsInput>;
};

type UseGetCustomNotificationsOptions = {
  queryParamsInput?: Partial<GetCustomNotificationsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCustomNotificationsQueryOptions>;
};

export const getCustomNotificationsQueryOptions = ({
  queryParamsInput = {}
}: GetCustomNotificationsQueryOptionsParams) => {
  const normalized =
    getCustomNotificationsQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [
      queryKeys.customNotifications.getCustomNotifications.key,
      normalized
    ],
    queryFn: () => getCustomNotifications(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

export const useGetCustomNotifications = ({
  queryParamsInput,
  queryConfig
}: UseGetCustomNotificationsOptions = {}) =>
  useQuery({
    ...getCustomNotificationsQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
