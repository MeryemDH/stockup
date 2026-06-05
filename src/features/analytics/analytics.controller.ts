/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { Role } from 'src/utils/enums';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { ANALYTICS_ROUTE } from './constants/analytics.routes';
import {
  AnalyticsOverviewItemDto,
  ConversionFunnelAnalyticsDto,
  RushHourAnalyticsDto,
  TopCategoryAnalyticsDto,
  TopViewedProductAnalyticsDto,
} from './dto/responses/analytics-response.dto';

/* -------------------------------------------------------------------------- */
/*                            Analytics Controller                            */
/* -------------------------------------------------------------------------- */
@Controller(ANALYTICS_ROUTE.BASE)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  /*********************************overview*********************************** */
  @Get(ANALYTICS_ROUTE.OVERVIEW.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.OVERVIEW.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.OVERVIEW,
    type: AnalyticsOverviewItemDto,
  })
  getOverview() {
    return this.analyticsService.getOverview();
  }

  /*****************************topViewedProducts****************************** */
  @Get(ANALYTICS_ROUTE.TOP_VIEWED_PRODUCTS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_VIEWED_PRODUCTS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_VIEWED_PRODUCTS,
    type: TopViewedProductAnalyticsDto,
  })
  getTopViewedProducts() {
    return this.analyticsService.getTopViewedProducts();
  }

  /********************************topCategories******************************* */
  @Get(ANALYTICS_ROUTE.TOP_CATEGORIES.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_CATEGORIES.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_CATEGORIES,
    type: TopCategoryAnalyticsDto,
  })
  getTopCategories() {
    return this.analyticsService.getTopCategories();
  }

  /******************************conversionFunnel****************************** */
  @Get(ANALYTICS_ROUTE.CONVERSION_FUNNEL.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.CONVERSION_FUNNEL.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.CONVERSION_FUNNEL,
    type: ConversionFunnelAnalyticsDto,
  })
  getConversionFunnel() {
    return this.analyticsService.getConversionFunnel();
  }

  /********************************rushHours*********************************** */
  @Get(ANALYTICS_ROUTE.RUSH_HOURS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.RUSH_HOURS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.RUSH_HOURS,
    type: RushHourAnalyticsDto,
  })
  getRushHours() {
    return this.analyticsService.getRushHours();
  }
}
