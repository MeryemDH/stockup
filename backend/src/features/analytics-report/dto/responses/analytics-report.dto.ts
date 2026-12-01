/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class AnalyticsReportDto {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: Number }) month!: number;
  @ApiProperty({ type: Number }) year!: number;
  @ApiProperty({ type: String }) pdfUrl!: string;
  @ApiProperty({ type: String }) generatedAt!: string;
}

export class AnalyticsReportListDto {
  @ApiProperty({ type: PageInfoDto })   pageInfo!: PageInfoDto;
  @ApiProperty({ type: [AnalyticsReportDto] }) nodes!: AnalyticsReportDto[];
}

