import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { GeoDistributionResponse } from '../types';

const now = new Date();

export const getGeoDistributionQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetGeoDistributionQueryParamsInput = z.infer<
  typeof getGeoDistributionQueryParamsSchema
>;

export const getGeoDistribution = (
  params: GetGeoDistributionQueryParamsInput,
): Promise<GeoDistributionResponse> =>
  apiClient.get('/dashboard/customers/geo-distribution', { params });

type GetGeoDistributionQueryOptionsParams = {
  queryParamsInput?: Partial<GetGeoDistributionQueryParamsInput>;
};

type UseGetGeoDistributionOptions = {
  queryParamsInput?: Partial<GetGeoDistributionQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getGeoDistributionQueryOptions>;
};

export const getGeoDistributionQueryOptions = ({
  queryParamsInput = {},
}: GetGeoDistributionQueryOptionsParams) => {
  const normalized = getGeoDistributionQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.geoDistribution.key, normalized],
    queryFn: () => getGeoDistribution(normalized),
  });
};

export const useGetGeoDistribution = ({
  queryParamsInput,
  queryConfig,
}: UseGetGeoDistributionOptions = {}) =>
  useQuery({
    ...getGeoDistributionQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
