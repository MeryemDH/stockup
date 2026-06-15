import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { PromoStatsResponse } from '../types';

const now = new Date();

export const getPromoStatsQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetPromoStatsQueryParamsInput = z.infer<typeof getPromoStatsQueryParamsSchema>;

export const getPromoStats = (params: GetPromoStatsQueryParamsInput): Promise<PromoStatsResponse> =>
  apiClient.get('/dashboard/promos/stats', { params });

type GetPromoStatsQueryOptionsParams = {
  queryParamsInput?: Partial<GetPromoStatsQueryParamsInput>;
};

type UseGetPromoStatsOptions = {
  queryParamsInput?: Partial<GetPromoStatsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getPromoStatsQueryOptions>;
};

export const getPromoStatsQueryOptions = ({ queryParamsInput = {} }: GetPromoStatsQueryOptionsParams) => {
  const normalized = getPromoStatsQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.promoStats.key, normalized],
    queryFn: () => getPromoStats(normalized),
  });
};

export const useGetPromoStats = ({ queryParamsInput, queryConfig }: UseGetPromoStatsOptions = {}) =>
  useQuery({
    ...getPromoStatsQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
