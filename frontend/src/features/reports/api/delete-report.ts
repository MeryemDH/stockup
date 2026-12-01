/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
// Lib dependencies
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';

// Constants
import { queryKeys } from '@shared/constants/query-keys';

// Types
import { ApiDeleteReport } from '../types';

/* ------------------------------------------------------------------------------------- */
/*                                     Schemas                                          */
/* ----------------------------------------------------------------------------------- */
export const deleteReportParamsSchema = z.object({
  id: z.string().cuid2()
});

/* ------------------------------------------------------------------------------------- */
/*                                     Types                                            */
/* ----------------------------------------------------------------------------------- */
export type DeleteReportParams = z.infer<typeof deleteReportParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const deleteReport = ({
  id
}: DeleteReportParams): Promise<ApiDeleteReport> => {
  return apiClient.delete(`/reports/${id}`);
};

/* -------------------------------------------------------------------------- */
/*                              Mutation Options                              */
/* -------------------------------------------------------------------------- */
type useDeleteReportOptions = {
  mutationConfig?: TMutationConfig<typeof deleteReport>;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useDeleteReportMutation = ({
  mutationConfig
}: useDeleteReportOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.reports.getReports.key]
      });
      onSuccess?.(...args);
    },
    onError: (...args) => {
      onError?.(...args);
    },
    mutationFn: deleteReport,
    ...restConfig
  });
};
