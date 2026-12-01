import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';
import type { ApiGetHomeBanners } from '../types';

export const getHomeBannersQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(INITIAL_PAGE),
  limit: limitQueryParamSchema.default(PAGE_SIZES[0]),
  search: z.string().optional(),
  isActive: z.boolean().optional()
});

export type GetHomeBannersQueryParamsInput = z.infer<
  typeof getHomeBannersQueryParamsSchema
>;

export const getHomeBanners = (
  params: GetHomeBannersQueryParamsInput
): Promise<ApiGetHomeBanners> => {
  return apiClient.get('/home-banners', { params });
};

type GetHomeBannersQueryOptionsParams = {
  queryParamsInput?: Partial<GetHomeBannersQueryParamsInput>;
};

type UseGetHomeBannersOptions = {
  queryParamsInput?: Partial<GetHomeBannersQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getHomeBannersQueryOptions>;
};

export const getHomeBannersQueryOptions = ({
  queryParamsInput = {}
}: GetHomeBannersQueryOptionsParams) => {
  const normalized = getHomeBannersQueryParamsSchema.parse(queryParamsInput);

  return queryOptions({
    queryKey: [queryKeys.homeBanners.getHomeBanners.key, normalized],
    queryFn: () => getHomeBanners(normalized)
  });
};

export const useGetHomeBanners = ({
  queryParamsInput,
  queryConfig
}: UseGetHomeBannersOptions = {}) =>
  useQuery({
    ...getHomeBannersQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
