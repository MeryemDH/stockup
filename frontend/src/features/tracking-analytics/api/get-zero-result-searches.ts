/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetZeroResultSearches } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getZeroResultSearchesQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(10),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetZeroResultSearchesQueryParamsInput = z.infer<
  typeof getZeroResultSearchesQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getZeroResultSearches = (
  params: GetZeroResultSearchesQueryParamsInput
): Promise<ApiGetZeroResultSearches> =>
  apiClient.get('/analytics/zero-result-searches', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetZeroResultSearchesQueryOptionsParams = {
  queryParamsInput?: Partial<GetZeroResultSearchesQueryParamsInput>;
};

export const getZeroResultSearchesQueryOptions = ({
  queryParamsInput = {},
}: GetZeroResultSearchesQueryOptionsParams) => {
  const normalized = getZeroResultSearchesQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.zeroResultSearches.key, normalized],
    queryFn: () => getZeroResultSearches(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetZeroResultSearchesOptions = {
  queryParamsInput?: Partial<GetZeroResultSearchesQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getZeroResultSearchesQueryOptions>;
};

export const useGetZeroResultSearches = ({
  queryParamsInput,
  queryConfig,
}: UseGetZeroResultSearchesOptions = {}) =>
  useQuery({ ...getZeroResultSearchesQueryOptions({ queryParamsInput }), ...queryConfig });
