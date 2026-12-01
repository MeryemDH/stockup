/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller, Get, Query } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { Role } from 'src/utils/enums';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { ANALYTICS_ROUTE } from './constants/analytics.routes';
import {
  ActiveUsersSessionsAnalyticsDto,
  AnalyticsOverviewItemDto,
  AnalyticsSummaryDto,
  ConversionFunnelAnalyticsDto,
  DeviceBreakdownAnalyticsDto,
  RushHourAnalyticsDto,
  TopAddedToCartProductAnalyticsDto,
  TopCategoryAnalyticsDto,
  TopPurchasedProductAnalyticsDto,
  TopSearchTermAnalyticsDto,
  TopViewedProductAnalyticsDto,
  ViewedNotPurchasedProductAnalyticsDto,
  ZeroResultSearchAnalyticsDto,
} from './dto/responses/analytics-response.dto';
import { AnalyticsCursorQueryDto } from './dto/requests/analytics-cursor-query.dto';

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
  getOverview(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getOverview(query);
  }

  /*****************************topViewedProducts****************************** */
  @Get(ANALYTICS_ROUTE.TOP_VIEWED_PRODUCTS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_VIEWED_PRODUCTS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_VIEWED_PRODUCTS,
    type: TopViewedProductAnalyticsDto,
  })
  getTopViewedProducts(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getTopViewedProducts(query);
  }

  /********************************topCategories******************************* */
  @Get(ANALYTICS_ROUTE.TOP_CATEGORIES.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_CATEGORIES.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_CATEGORIES,
    type: TopCategoryAnalyticsDto,
  })
  getTopCategories(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getTopCategories(query);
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
  getRushHours(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getRushHours(query);
  }

  /***************************activeUsersSessions***************************** */
  @Get(ANALYTICS_ROUTE.ACTIVE_USERS_SESSIONS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.ACTIVE_USERS_SESSIONS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.ACTIVE_USERS_SESSIONS,
    type: ActiveUsersSessionsAnalyticsDto,
  })
  getActiveUsersSessions(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getActiveUsersSessions(query);
  }

  /************************topAddedToCartProducts***************************** */
  @Get(ANALYTICS_ROUTE.TOP_ADDED_TO_CART_PRODUCTS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_ADDED_TO_CART_PRODUCTS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_ADDED_TO_CART_PRODUCTS,
    type: TopAddedToCartProductAnalyticsDto,
  })
  getTopAddedToCartProducts(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getTopAddedToCartProducts(query);
  }

  /**************************topPurchasedProducts***************************** */
  @Get(ANALYTICS_ROUTE.TOP_PURCHASED_PRODUCTS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_PURCHASED_PRODUCTS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_PURCHASED_PRODUCTS,
    type: TopPurchasedProductAnalyticsDto,
  })
  getTopPurchasedProducts(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getTopPurchasedProducts(query);
  }

  /***********************viewedNotPurchasedProducts************************** */
  @Get(ANALYTICS_ROUTE.VIEWED_NOT_PURCHASED_PRODUCTS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(
    ANALYTICS_ROUTE.VIEWED_NOT_PURCHASED_PRODUCTS.responseMessage,
  )
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.VIEWED_NOT_PURCHASED_PRODUCTS,
    type: ViewedNotPurchasedProductAnalyticsDto,
  })
  getViewedNotPurchasedProducts(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getViewedNotPurchasedProducts(query);
  }

  /******************************topSearchTerms******************************* */
  @Get(ANALYTICS_ROUTE.TOP_SEARCH_TERMS.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.TOP_SEARCH_TERMS.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.TOP_SEARCH_TERMS,
    type: TopSearchTermAnalyticsDto,
  })
  getTopSearchTerms(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getTopSearchTerms(query);
  }

  /*****************************zeroResultSearches**************************** */
  @Get(ANALYTICS_ROUTE.ZERO_RESULT_SEARCHES.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.ZERO_RESULT_SEARCHES.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.ZERO_RESULT_SEARCHES,
    type: ZeroResultSearchAnalyticsDto,
  })
  getZeroResultSearches(@Query() query: AnalyticsCursorQueryDto) {
    return this.analyticsService.getZeroResultSearches(query);
  }

  /*********************************summary*********************************** */
  @Get(ANALYTICS_ROUTE.SUMMARY.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.SUMMARY.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.SUMMARY,
    type: AnalyticsSummaryDto,
  })
  getAnalyticsSummary() {
    return this.analyticsService.getAnalyticsSummary();
  }

  /******************************deviceBreakdown****************************** */
  @Get(ANALYTICS_ROUTE.DEVICE_BREAKDOWN.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(ANALYTICS_ROUTE.DEVICE_BREAKDOWN.responseMessage)
  @SwaggerResponse({
    ...ANALYTICS_ROUTE.DEVICE_BREAKDOWN,
    type: DeviceBreakdownAnalyticsDto,
  })
  getDeviceBreakdown() {
    return this.analyticsService.getDeviceBreakdown();
  }
}
