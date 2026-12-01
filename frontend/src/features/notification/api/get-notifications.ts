import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { LanguageCodeEnum } from '@shared/enums/language-code';
import { GetNotificationsApiResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getNotificationsParamsSchema = z.object({
  limit: z.number().int().min(1).default(20),
  cursor: z.string().optional(),
  unreadOnly: z.boolean().optional(),
  lang: z.nativeEnum(LanguageCodeEnum).optional()
});

export type GetNotificationsParamsInput = z.infer<
  typeof getNotificationsParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getNotifications = (
  params: GetNotificationsParamsInput
): Promise<GetNotificationsApiResponse> => {
  return apiClient.get('/notifications', { params });
};

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetNotificationsQueryOptionsParams = {
  queryParamsInput?: Partial<GetNotificationsParamsInput>;
};

export const getNotificationsQueryOptions = ({
  queryParamsInput = {}
}: GetNotificationsQueryOptionsParams) => {
  const normalized = getNotificationsParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.notifications.getNotifications.key, normalized],
    queryFn: () => getNotifications(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseGetNotificationsOptions = {
  queryParamsInput?: Partial<GetNotificationsParamsInput>;
  queryConfig?: QueryConfig<typeof getNotificationsQueryOptions>;
};

export const useGetNotifications = ({
  queryParamsInput,
  queryConfig
}: UseGetNotificationsOptions = {}) =>
  useQuery({
    ...getNotificationsQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
