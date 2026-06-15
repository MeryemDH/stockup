/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { queryKeys } from '@shared/constants/query-keys';
import type { GenerateReportInput, Report } from '@shared/types/reports';

/* -------------------------------------------------------------------------- */
/*                                    API                                     */
/* -------------------------------------------------------------------------- */
export const generateReport = (body: GenerateReportInput): Promise<Report> =>
  apiClient.post('/reports', body);

/* -------------------------------------------------------------------------- */
/*                                    Hook                                    */
/* -------------------------------------------------------------------------- */
export const useGenerateReportMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: generateReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.reports.getReports.key] });
    },
  });
};
