/* ************************************************************************** */
/*                       Analytics Report Controller                          */
/* ************************************************************************** */

import { Body, Controller, Get, Post } from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { AnalyticsReportService } from './analytics-report.service';
import { GenerateReportDto } from './dto/requests/generate-report.dto';
import {
  AnalyticsReportDto,
  AnalyticsReportListDto,
} from './dto/responses/analytics-report.dto';
import { ANALYTICS_REPORT_ROUTE } from './constants/analytics-report.routes';

/* -------------------------------------------------------------------------- */
/*                               Controller                                   */
/* -------------------------------------------------------------------------- */

@Controller(ANALYTICS_REPORT_ROUTE.BASE)
@Roles(Role.ADMIN)
export class AnalyticsReportController {
  constructor(private readonly service: AnalyticsReportService) {}

  /* ── POST /analytics-reports/generate ── */
  @Post(ANALYTICS_REPORT_ROUTE.GENERATE.path)
  @ResponseMessage(ANALYTICS_REPORT_ROUTE.GENERATE.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_REPORT_ROUTE.GENERATE,
    type: AnalyticsReportDto,
  })
  generate(@Body() dto: GenerateReportDto): Promise<AnalyticsReportDto> {
    return this.service.generate(dto.month, dto.year);
  }

  /* ── GET /analytics-reports ── */
  @Get(ANALYTICS_REPORT_ROUTE.LIST.path)
  @ResponseMessage(ANALYTICS_REPORT_ROUTE.LIST.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_REPORT_ROUTE.LIST,
    type: AnalyticsReportListDto,
  })
  listReports(): Promise<AnalyticsReportListDto> {
    return this.service.listReports();
  }
}
