/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import type { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetConversionFunnel } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    Api                                     */
/* -------------------------------------------------------------------------- */

export const getConversionFunnel = (params?: { date?: string }): Promise<ApiGetConversionFunnel> =>
  apiClient.get('/analytics/conversion-funnel', { params });

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getConversionFunnelQueryOptions = ({ date }: { date?: string } = {}) =>
  queryOptions({
    queryKey: [queryKeys.analytics.conversionFunnel.key, { date }],
    queryFn: () => getConversionFunnel({ date }),
  });

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */

type UseGetConversionFunnelOptions = {
  date?: string;
  queryConfig?: QueryConfig<typeof getConversionFunnelQueryOptions>;
};

export const useGetConversionFunnel = ({ date, queryConfig }: UseGetConversionFunnelOptions = {}) =>
  useQuery({ ...getConversionFunnelQueryOptions({ date }), ...queryConfig });
