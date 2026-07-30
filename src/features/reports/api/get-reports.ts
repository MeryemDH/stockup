/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Libs Dependencies
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import type { ApiGetReports } from '../types';
import type { QueryConfig } from '@lib/react-query';

// Schemas
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getReportsQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10),
  year: z.coerce.number().int().min(2020).optional(),
  month: z.coerce.number().int().min(1).max(12).optional(),
  archived: z
    .union([z.boolean(), z.enum(['true', 'false']).transform((v) => v === 'true')])
    .optional(),
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                            */
/* -------------------------------------------------------------------------- */
export type GetReportsQueryParamsInput = z.infer<typeof getReportsQueryParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getReports = (
  params: GetReportsQueryParamsInput,
): Promise<ApiGetReports> => {
  return apiClient.get('/reports', { params });
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type GetReportsQueryOptionsParams = {
  queryParamsInput?: Partial<GetReportsQueryParamsInput>;
};

type UseGetReportsOptions = {
  queryParamsInput?: Partial<GetReportsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getReportsQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                          Query Options                                     */
/* -------------------------------------------------------------------------- */
export const getReportsQueryOptions = ({
  queryParamsInput = {},
}: GetReportsQueryOptionsParams) => {
  const normalized = getReportsQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.reports.getReports.key, normalized],
    queryFn: () => getReports(normalized),
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetReports = ({
  queryParamsInput,
  queryConfig,
}: UseGetReportsOptions = {}) =>
  useQuery({
    ...getReportsQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
