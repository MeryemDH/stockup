/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { PaginateResponse } from '@shared/types/pagination';
import { Report } from '@shared/types/reports';

/* -------------------------------------------------------------------------- */
/*                                 Api Types                                  */
/* -------------------------------------------------------------------------- */

type ApiGetReports = PaginateResponse<Report>;

type ApiDeleteReport = {
  data: {
    deletedCount: number;
  };
};

type GeneratingReport = { month: number; year: number };

type ApiGetGenerating = {
  data: GeneratingReport[];
};

export type {
  ApiGetReports,
  ApiDeleteReport,
  ApiGetGenerating,
  GeneratingReport
};
