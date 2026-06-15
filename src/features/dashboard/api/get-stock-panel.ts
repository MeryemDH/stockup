/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';

import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import type { StockPanelResponse } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */

export const getStockPanel = (): Promise<StockPanelResponse> =>
  apiClient.get('/dashboard/products/stock-panel');

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getStockPanelQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.dashboard.stockPanel.key],
    queryFn: () => getStockPanel(),
  });

/* -------------------------------------------------------------------------- */
/*                                   Hook                                     */
/* -------------------------------------------------------------------------- */

type UseGetStockPanelOptions = {
  queryConfig?: QueryConfig<typeof getStockPanelQueryOptions>;
};

export const useGetStockPanel = ({ queryConfig }: UseGetStockPanelOptions = {}) =>
  useQuery({
    ...getStockPanelQueryOptions(),
    ...queryConfig,
  });
