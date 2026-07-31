/* -------------------------------------------------------------------------- */
/*                              Report Types                                  */
/* -------------------------------------------------------------------------- */

export type Report = {
  id: string;
  month: number;
  year: number;
  pdfUrl: string;
  markdownSummary: string;
  generatedAt: string;
};


export type GenerateReportInput = {
  month: number;
  year: number;
}
