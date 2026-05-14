
/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */

import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { QueryConfig } from '@lib/react-query';
import { queryKeys } from '@shared/constants/query-keys';
import { ApiGetSettings } from '../types';


/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getSettings = (): Promise<ApiGetSettings> => {
  return apiClient.get('/settings');
};

/* -------------------------------------------------------------------------- */
/*                               Query Options                                */
/* -------------------------------------------------------------------------- */

export const getSettingsQueryOptions = () =>
  queryOptions({
    queryKey: [queryKeys.settings.getSettings.key],
    queryFn: getSettings
  });

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

type UseGetSettingsOptions = {
  queryConfig?: QueryConfig<typeof getSettingsQueryOptions>;
};

export const useGetSettings = ({ queryConfig }: UseGetSettingsOptions = {}) => {
  return useQuery({
    ...getSettingsQueryOptions(),
    ...queryConfig
  });
};
