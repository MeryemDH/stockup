/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@lib/api-client';
import { TMutationConfig } from '@lib/react-query';
import { z } from 'zod';
import { queryKeys } from '@shared/constants/query-keys';
import { monthYearQueryParamsSchema } from '@shared/schemas/query-params.schema';
import type { Report } from '@shared/types/reports';

/* -------------------------------------------------------------------------- */
/*                                     Schemas                                   */
/* -------------------------------------------------------------------------- */
export const generateReportBodyInputSchema = monthYearQueryParamsSchema;

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */

export type GenerateReportBodyInput = z.infer<
  typeof generateReportBodyInputSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const generateReport = ({
  body
}: {
  body: GenerateReportBodyInput;
}): Promise<Report> => {
  return apiClient.post('/reports', body);
};

/* -------------------------------------------------------------------------- */
/*                                     Mutation Options                       */
/* -------------------------------------------------------------------------- */

type UseGenerateReportOptions = {
  mutationConfig?: TMutationConfig<typeof generateReport>;
};
/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
export const useGenerateReportMutation = ({
  mutationConfig
}: UseGenerateReportOptions = {}) => {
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
    mutationFn: generateReport,
    ...restConfig
  });
};
