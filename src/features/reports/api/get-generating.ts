/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import type { ApiGetGenerating } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const getGeneratingReports = (): Promise<ApiGetGenerating> =>
  apiClient.get('/reports/generating');

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */
export const useGetGeneratingReports = () =>
  useQuery({
    queryKey: [queryKeys.reports.getGenerating.key],
    queryFn: getGeneratingReports,
    refetchInterval: 5000,
    staleTime: 0,
  });
