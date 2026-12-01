/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetTopCategories } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getTopCategoriesQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(20),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetTopCategoriesQueryParamsInput = z.infer<typeof getTopCategoriesQueryParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getTopCategories = (
  params: GetTopCategoriesQueryParamsInput
): Promise<ApiGetTopCategories> =>
  apiClient.get('/analytics/top-categories', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getTopCategoriesQueryOptions = ({
  queryParamsInput = {},
}: {
  queryParamsInput?: Partial<GetTopCategoriesQueryParamsInput>;
}) => {
  const normalized = getTopCategoriesQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.topCategories.key, normalized],
    queryFn: () => getTopCategories(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetTopCategoriesOptions = {
  queryParamsInput?: Partial<GetTopCategoriesQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getTopCategoriesQueryOptions>;
};

export const useGetTopCategories = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopCategoriesOptions = {}) =>
  useQuery({ ...getTopCategoriesQueryOptions({ queryParamsInput }), ...queryConfig });
