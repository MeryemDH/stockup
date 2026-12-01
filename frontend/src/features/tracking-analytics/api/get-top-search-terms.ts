/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { limitQueryParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetTopSearchTerms } from '../types';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const getTopSearchTermsQueryParamsSchema = z.object({
  limit: limitQueryParamSchema.default(10),
  cursor: z.string().optional(),
  date: z.string().optional(),
});

export type GetTopSearchTermsQueryParamsInput = z.infer<
  typeof getTopSearchTermsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                   Api                                      */
/* -------------------------------------------------------------------------- */

export const getTopSearchTerms = (
  params: GetTopSearchTermsQueryParamsInput
): Promise<ApiGetTopSearchTerms> =>
  apiClient.get('/analytics/top-search-terms', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

type GetTopSearchTermsQueryOptionsParams = {
  queryParamsInput?: Partial<GetTopSearchTermsQueryParamsInput>;
};

export const getTopSearchTermsQueryOptions = ({
  queryParamsInput = {},
}: GetTopSearchTermsQueryOptionsParams) => {
  const normalized = getTopSearchTermsQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.analytics.topSearchTerms.key, normalized],
    queryFn: () => getTopSearchTerms(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetTopSearchTermsOptions = {
  queryParamsInput?: Partial<GetTopSearchTermsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getTopSearchTermsQueryOptions>;
};

export const useGetTopSearchTerms = ({
  queryParamsInput,
  queryConfig,
}: UseGetTopSearchTermsOptions = {}) =>
  useQuery({ ...getTopSearchTermsQueryOptions({ queryParamsInput }), ...queryConfig });
