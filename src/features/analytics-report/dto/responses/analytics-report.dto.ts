/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class AnalyticsReportDto {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: Number }) month!: number;
  @ApiProperty({ type: Number }) year!: number;
  @ApiProperty({ type: String }) pdfUrl!: string;
  @ApiProperty({ type: String }) markdownSummary!: string;
  @ApiProperty({ type: String }) generatedAt!: string;
}

export class AnalyticsReportListDto {
  @ApiProperty({ type: [AnalyticsReportDto] }) items!: AnalyticsReportDto[];
}
