/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Libs Dependencies
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { ApiGetCategories } from '../types';
import { QueryConfig } from '@lib/react-query';

// Schemas
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getCategoriesQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10),
  search: z.string().optional(),
  isActive: z
    .union([
      z.boolean(),
      z.enum(['true', 'false']).transform((value) => value === 'true')
    ])
    .optional(),
  isPopular: z.union([
    z.boolean(),
    z.enum(['true', 'false']).transform((value) => value === 'true')
  ]).optional(),
  isNew: z.union([
    z.boolean(),
    z.enum(['true', 'false']).transform((value) => value === 'true')
  ]).optional()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                            */
/* -------------------------------------------------------------------------- */
export type GetCategoriesQueryParamsInput = z.infer<
  typeof getCategoriesQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getCategories = (
  params: GetCategoriesQueryParamsInput
): Promise<ApiGetCategories> => {
  const normalized = getCategoriesQueryParamsSchema.parse(params);

  return apiClient.get('/categories/dashboard', { params: normalized });
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type GetCategoriesQueryOptionsParams = {
  queryParamsInput?: Partial<GetCategoriesQueryParamsInput>;
};

type UseGetCategoriesOptions = {
  queryParamsInput?: Partial<GetCategoriesQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getCategoriesQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                          Query Options                                     */
/* -------------------------------------------------------------------------- */
export const getCategoriesQueryOptions = ({
  queryParamsInput = {}
}: GetCategoriesQueryOptionsParams) => {
  const normalized = getCategoriesQueryParamsSchema.parse(queryParamsInput);
  const key = [queryKeys.categories.getCategories.key, normalized];

  return queryOptions({
    queryKey: key,
    queryFn: () => getCategories(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetCategories = ({
  queryParamsInput,
  queryConfig
}: UseGetCategoriesOptions = {}) => {
  return useQuery({
    ...getCategoriesQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
};
