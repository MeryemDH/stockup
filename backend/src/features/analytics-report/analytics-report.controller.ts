/* ************************************************************************** */
/*                       Analytics Report Controller                          */
/* ************************************************************************** */

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { ListReportsQueryDto } from './dto/requests/list-reports-query.dto';
import { AnalyticsReportService } from './analytics-report.service';
import { GenerateReportDto } from './dto/requests/generate-report.dto';
import {
  AnalyticsReportDto,
  AnalyticsReportListDto,
} from './dto/responses/analytics-report.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { ANALYTICS_REPORT_ROUTE } from './constants/analytics-report.routes';

/* -------------------------------------------------------------------------- */
/*                               Controller                                   */
/* -------------------------------------------------------------------------- */

@Controller(ANALYTICS_REPORT_ROUTE.BASE)
@Roles(Role.ADMIN)
export class AnalyticsReportController {
  constructor(private readonly service: AnalyticsReportService) {}

  /* ── POST /reports ── */
  @Post(ANALYTICS_REPORT_ROUTE.GENERATE.path)
  @ResponseMessage(ANALYTICS_REPORT_ROUTE.GENERATE.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_REPORT_ROUTE.GENERATE,
    type: AnalyticsReportDto,
  })
  generate(@Body() dto: GenerateReportDto): Promise<AnalyticsReportDto> {
    return this.service.generate(dto.month, dto.year);
  }

  /* ── GET /reports ── */
  @Get(ANALYTICS_REPORT_ROUTE.LIST.path)
  @ResponseMessage(ANALYTICS_REPORT_ROUTE.LIST.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_REPORT_ROUTE.LIST,
    type: AnalyticsReportListDto,
  })
  listReports(
    @Query() query: ListReportsQueryDto,
  ): Promise<AnalyticsReportListDto> {
    return this.service.listReports(
      query.page,
      query.limit,
      query.year,
      query.month,
      query.archived,
    );
  }

  /* ── DELETE /reports/:id ── */
  @Delete(ANALYTICS_REPORT_ROUTE.DELETE.path)
  @ResponseMessage(ANALYTICS_REPORT_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_REPORT_ROUTE.DELETE,
    type: DeleteResponseDto,
  })
  deleteReport(@Param('id') id: string): Promise<DeleteResponseDto> {
    return this.service.deleteReport(id);
  }

  /* ── GET /reports/generating ── */
  @Get(ANALYTICS_REPORT_ROUTE.GENERATING.path)
  @ResponseMessage(ANALYTICS_REPORT_ROUTE.GENERATING.responseMessage)
  getGenerating(): { month: number; year: number }[] {
    return this.service.getGenerating();
  }
}
