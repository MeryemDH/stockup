import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { numberQuerypParamSchema } from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import type { PromoKpisResponse } from '../types';

const now = new Date();

export const getPromoKpisQueryParamsSchema = z.object({
  month: numberQuerypParamSchema.refine((v) => v >= 1 && v <= 12).default(now.getMonth() + 1),
  year: numberQuerypParamSchema.default(now.getFullYear()),
});

export type GetPromoKpisQueryParamsInput = z.infer<typeof getPromoKpisQueryParamsSchema>;

export const getPromoKpis = (params: GetPromoKpisQueryParamsInput): Promise<PromoKpisResponse> =>
  apiClient.get('/dashboard/promos/kpis', { params });

type GetPromoKpisQueryOptionsParams = {
  queryParamsInput?: Partial<GetPromoKpisQueryParamsInput>;
};

type UseGetPromoKpisOptions = {
  queryParamsInput?: Partial<GetPromoKpisQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getPromoKpisQueryOptions>;
};

export const getPromoKpisQueryOptions = ({ queryParamsInput = {} }: GetPromoKpisQueryOptionsParams) => {
  const normalized = getPromoKpisQueryParamsSchema.parse(queryParamsInput);
  return queryOptions({
    queryKey: [queryKeys.dashboard.promoKpis.key, normalized],
    queryFn: () => getPromoKpis(normalized),
  });
};

export const useGetPromoKpis = ({ queryParamsInput, queryConfig }: UseGetPromoKpisOptions = {}) =>
  useQuery({
    ...getPromoKpisQueryOptions({ queryParamsInput }),
    ...queryConfig,
  });
