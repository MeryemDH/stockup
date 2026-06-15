/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import { z } from 'zod';
import { ApiDeleteReport } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const deleteReportParamsSchema = z.object({
  id: z.string().cuid2(),
});

export type DeleteReportParams = z.infer<typeof deleteReportParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const deleteReport = ({ id }: DeleteReportParams): Promise<ApiDeleteReport> =>
  apiClient.delete(`/reports/${id}`);

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */
export const useDeleteReportMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.reports.getReports.key] });
    },
  });
};
