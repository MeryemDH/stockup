/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { GeoDistributionResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getGeoDistributionQueryParamsSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type GetGeoDistributionQueryParamsInput = z.infer<
  typeof getGeoDistributionQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getGeoDistribution = (
  params: GetGeoDistributionQueryParamsInput,
): Promise<GeoDistributionResponse> =>
  apiClient.get('/dashboard/customers/geo-distribution', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

export const useGetGeoDistribution = ({
  queryParamsInput,
  queryConfig,
}: UseGetGeoDistributionOptions = {}) =>
  useQuery({
    ...getGeoDistributionQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
