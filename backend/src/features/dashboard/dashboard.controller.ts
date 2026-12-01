/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller, Get, Param, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { DASHBOARD_ROUTE } from './constants/dashboard.routes';
import type { SafeUser } from '../auth/types';
import { RecentActivityResponseDto } from './dto/responses/recent-activity.dto';
import { UserActivityResponseDto } from './dto/responses/user-activity.dto';
import { StockAlertsResponseDto } from './dto/responses/stock-alerts.dto';
import { OverviewKpiDto } from './dto/responses/overview-kpi.dto';
import { CategorySalesResponseDto } from './dto/responses/category-sales.dto';
import { UpcomingEventsResponseDto } from './dto/responses/upcoming-events.dto';
import { RevenueChartResponseDto } from './dto/responses/revenue-chart.dto';
import { ProductKpisDto } from './dto/responses/product-kpis.dto';
import { StockRotationResponseDto } from './dto/responses/stock-rotation.dto';
import { StockPanelResponseDto } from './dto/responses/stock-panel.dto';
import { PopularProductsResponseDto } from './dto/responses/popular-products.dto';
import { TopProductsResponseDto } from './dto/responses/top-products.dto';
import { DeadStockCursorResponseDto } from './dto/responses/dead-stock-cursor.dto';
import { OrderKpisDto } from './dto/responses/order-kpis.dto';
import { OrdersByStatusResponseDto } from './dto/responses/orders-by-status.dto';
import { OrdersTrendResponseDto } from './dto/responses/orders-trend.dto';
import { OrdersByRegionResponseDto } from './dto/responses/orders-by-region.dto';
import { OrdersRushHoursResponseDto } from './dto/responses/orders-rush-hours.dto';
import { CustomerKpisDto } from './dto/responses/customer-kpis.dto';
import { CustomerTrendResponseDto } from './dto/responses/customer-trend.dto';
import { TopCustomersResponseDto } from './dto/responses/top-customers.dto';
import { InactiveCustomersResponseDto } from './dto/responses/inactive-customers.dto';
import { GeoDistributionResponseDto } from './dto/responses/geo-distribution.dto';
import { PromoKpisDto } from './dto/responses/promo-kpis.dto';
import { PromoStatsResponseDto } from './dto/responses/promo-stats.dto';

/*-------------------------------------------------------------------------- */
/*                             Dashboard Controller                          */
/*-------------------------------------------------------------------------- */
@Controller(DASHBOARD_ROUTE.BASE)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  /* ── Own profile: recent activity (role-based) ── */
  @Get(DASHBOARD_ROUTE.RECENT_ACTIVITY.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.RECENT_ACTIVITY.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.RECENT_ACTIVITY,
    type: RecentActivityResponseDto,
  })
  getRecentActivity(
    @CurrentUser() user: SafeUser,
    @Query('limit') limit?: string,
    @Query('page') page?: string,
    @Query('month') month?: string,
    @Query('year') year?: string,
  ): Promise<RecentActivityResponseDto> {
    return this.dashboardService.getRecentActivity(
      user.role as Role,
      limit ? Math.min(parseInt(limit, 10), 50) : 15,
      page ? Math.max(parseInt(page, 10), 1) : 1,
      month ? parseInt(month, 10) : undefined,
      year ? parseInt(year, 10) : undefined,
    );
  }

  /* ── Internal user profile: what this user did ── */
  @Get(DASHBOARD_ROUTE.USER_ACTIVITY.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(DASHBOARD_ROUTE.USER_ACTIVITY.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.USER_ACTIVITY,
    type: UserActivityResponseDto,
  })
  getUserActivity(
    @Param('userId') userId: string,
    @Query('limit') limit?: string,
    @Query('page') page?: string,
  ): Promise<UserActivityResponseDto> {
    return this.dashboardService.getUserActivity(
      userId,
      limit ? Math.min(parseInt(limit, 10), 50) : 15,
      page ? Math.max(parseInt(page, 10), 1) : 1,
    );
  }

  /* ── Category sales: top 5 categories by revenue for the month ── */
  @Get(DASHBOARD_ROUTE.CATEGORY_SALES.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.CATEGORY_SALES.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.CATEGORY_SALES,
    type: CategorySalesResponseDto,
  })
  getCategorySales(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<CategorySalesResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getCategorySales(m, y);
  }

  /* ── Overview KPIs: 8 métriques filtrées par mois/année ── */
  @Get(DASHBOARD_ROUTE.OVERVIEW_KPI.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.OVERVIEW_KPI.responseMessage)
  @SwaggerResponse({ ...DASHBOARD_ROUTE.OVERVIEW_KPI, type: OverviewKpiDto })
  getOverviewKpis(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<OverviewKpiDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getOverviewKpis(m, y);
  }

  /* ── Product KPIs: low stock, dead stock + growth, avg rotation ── */
  @Get(DASHBOARD_ROUTE.PRODUCT_KPIS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.PRODUCT_KPIS.responseMessage)
  @SwaggerResponse({ ...DASHBOARD_ROUTE.PRODUCT_KPIS, type: ProductKpisDto })
  getProductKpis(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<ProductKpisDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getProductKpis(m, y);
  }

  /* ── Stock rotation: rotation days per active category ── */
  @Get(DASHBOARD_ROUTE.STOCK_ROTATION.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.STOCK_ROTATION.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.STOCK_ROTATION,
    type: StockRotationResponseDto,
  })
  getStockRotation(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<StockRotationResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getStockRotation(m, y);
  }

  /* ── Stock panel: low-stock list + dead-stock list for the month ── */
  @Get(DASHBOARD_ROUTE.STOCK_PANEL.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.STOCK_PANEL.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.STOCK_PANEL,
    type: StockPanelResponseDto,
  })
  getStockPanel(): Promise<StockPanelResponseDto> {
    return this.dashboardService.getStockPanel();
  }

  /* ── Revenue chart: daily or weekly revenue for the selected month ── */
  @Get(DASHBOARD_ROUTE.REVENUE_CHART.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.REVENUE_CHART.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.REVENUE_CHART,
    type: RevenueChartResponseDto,
  })
  getRevenueChart(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<RevenueChartResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getRevenueChart(m, y);
  }

  /* ── Upcoming events: scheduled notifications + future discounts ── */
  @Get(DASHBOARD_ROUTE.UPCOMING_EVENTS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.UPCOMING_EVENTS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.UPCOMING_EVENTS,
    type: UpcomingEventsResponseDto,
  })
  getUpcomingEvents(
    @Query('month') month?: string,
    @Query('year') year?: string,
  ): Promise<UpcomingEventsResponseDto> {
    return this.dashboardService.getUpcomingEvents(
      month ? parseInt(month, 10) : undefined,
      year ? parseInt(year, 10) : undefined,
    );
  }

  /* ── Popular products: active products in isPopular categories ── */
  @Get(DASHBOARD_ROUTE.POPULAR_PRODUCTS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.POPULAR_PRODUCTS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.POPULAR_PRODUCTS,
    type: PopularProductsResponseDto,
  })
  getPopularProducts(
    @Query('cursor') cursor?: string,
    @Query('limit') limit?: string,
  ): Promise<PopularProductsResponseDto> {
    const l = limit ? Math.min(Math.max(parseInt(limit, 10), 1), 50) : 6;
    return this.dashboardService.getPopularProducts(l, cursor);
  }

  /* ── Dead stock: products not sold this month, cursor-paginated by 4 ── */
  @Get(DASHBOARD_ROUTE.DEAD_STOCK.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.DEAD_STOCK.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.DEAD_STOCK,
    type: DeadStockCursorResponseDto,
  })
  getDeadStock(
    @Query('cursor') cursor?: string,
  ): Promise<DeadStockCursorResponseDto> {
    return this.dashboardService.getDeadStock(4, cursor);
  }

  /* ── Top products: top 7 by units sold for the selected month ── */
  @Get(DASHBOARD_ROUTE.TOP_PRODUCTS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.TOP_PRODUCTS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.TOP_PRODUCTS,
    type: TopProductsResponseDto,
  })
  getTopProducts(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<TopProductsResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getTopProducts(7, m, y);
  }

  /* ── Orders trend: daily delivered order count for the selected month ── */
  @Get(DASHBOARD_ROUTE.ORDERS_TREND.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.ORDERS_TREND.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.ORDERS_TREND,
    type: OrdersTrendResponseDto,
  })
  getOrdersTrend(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<OrdersTrendResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getOrdersTrend(m, y);
  }

  /* ── Orders by status: count per status for the selected month ── */
  @Get(DASHBOARD_ROUTE.ORDERS_BY_STATUS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.ORDERS_BY_STATUS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.ORDERS_BY_STATUS,
    type: OrdersByStatusResponseDto,
  })
  getOrdersByStatus(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<OrdersByStatusResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getOrdersByStatus(m, y);
  }

  /* ── Order KPIs: delivered, cancelled, cancellation rate, avg processing ── */
  @Get(DASHBOARD_ROUTE.ORDER_KPIS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.ORDER_KPIS.responseMessage)
  @SwaggerResponse({ ...DASHBOARD_ROUTE.ORDER_KPIS, type: OrderKpisDto })
  getOrderKpis(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<OrderKpisDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getOrderKpis(m, y);
  }

  /* ── Orders rush hours: order count per hour of day for the selected month ── */
  @Get(DASHBOARD_ROUTE.ORDERS_RUSH_HOURS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.ORDERS_RUSH_HOURS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.ORDERS_RUSH_HOURS,
    type: OrdersRushHoursResponseDto,
  })
  getOrdersRushHours(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<OrdersRushHoursResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getOrdersRushHours(m, y);
  }

  /* ── Orders by region: delivered orders grouped by city for the month ── */
  @Get(DASHBOARD_ROUTE.ORDERS_BY_REGION.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.ORDERS_BY_REGION.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.ORDERS_BY_REGION,
    type: OrdersByRegionResponseDto,
  })
  getOrdersByRegion(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<OrdersByRegionResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getOrdersByRegion(m, y);
  }

  /* ── Customer KPIs: new, returning, inactive customers for the month ── */
  @Get(DASHBOARD_ROUTE.CUSTOMER_KPIS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.CUSTOMER_KPIS.responseMessage)
  @SwaggerResponse({ ...DASHBOARD_ROUTE.CUSTOMER_KPIS, type: CustomerKpisDto })
  getCustomerKpis(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<CustomerKpisDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getCustomerKpis(m, y);
  }

  /* ── Promo stats: per-discount usage, revenue, avg basket impact ── */
  @Get(DASHBOARD_ROUTE.PROMO_STATS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.PROMO_STATS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.PROMO_STATS,
    type: PromoStatsResponseDto,
  })
  getPromoStats(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<PromoStatsResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getPromoStats(m, y);
  }

  /* ── Promo KPIs: total usage, revenue from discounted orders, active promos count ── */
  @Get(DASHBOARD_ROUTE.PROMO_KPIS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.PROMO_KPIS.responseMessage)
  @SwaggerResponse({ ...DASHBOARD_ROUTE.PROMO_KPIS, type: PromoKpisDto })
  getPromoKpis(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<PromoKpisDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getPromoKpis(m, y);
  }

  /* ── Customer geo distribution: top 5 cities + "Autre" for the rest ── */
  @Get(DASHBOARD_ROUTE.GEO_DISTRIBUTION.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.GEO_DISTRIBUTION.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.GEO_DISTRIBUTION,
    type: GeoDistributionResponseDto,
  })
  getCustomerGeoDistribution(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<GeoDistributionResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getCustomerGeoDistribution(m, y);
  }

  /* ── Inactive customers: ordered before month but not during it, top 7 most overdue ── */
  @Get(DASHBOARD_ROUTE.INACTIVE_CUSTOMERS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.INACTIVE_CUSTOMERS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.INACTIVE_CUSTOMERS,
    type: InactiveCustomersResponseDto,
  })
  getInactiveCustomers(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<InactiveCustomersResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getInactiveCustomers(m, y);
  }

  /* ── Top 5 customers by DELIVERED order revenue for the selected month ── */
  @Get(DASHBOARD_ROUTE.TOP_CUSTOMERS_BY_SPENDING.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.TOP_CUSTOMERS_BY_SPENDING.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.TOP_CUSTOMERS_BY_SPENDING,
    type: TopCustomersResponseDto,
  })
  getTopCustomersBySpending(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<TopCustomersResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getTopCustomersBySpending(m, y);
  }

  /* ── Customer trend: daily new + returning customers for the selected month ── */
  @Get(DASHBOARD_ROUTE.CUSTOMER_TREND.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.CUSTOMER_TREND.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.CUSTOMER_TREND,
    type: CustomerTrendResponseDto,
  })
  getCustomerTrend(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<CustomerTrendResponseDto> {
    const now = new Date();
    const m = month
      ? Math.min(Math.max(parseInt(month, 10), 1), 12)
      : now.getMonth() + 1;
    const y = year ? parseInt(year, 10) : now.getFullYear();
    return this.dashboardService.getCustomerTrend(m, y);
  }

  /* ── Stock alerts: LOW_STOCK + OUT_OF_STOCK products ── */
  @Get(DASHBOARD_ROUTE.STOCK_ALERTS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(DASHBOARD_ROUTE.STOCK_ALERTS.responseMessage)
  @SwaggerResponse({
    ...DASHBOARD_ROUTE.STOCK_ALERTS,
    type: StockAlertsResponseDto,
  })
  getStockAlerts(): Promise<StockAlertsResponseDto> {
    return this.dashboardService.getStockAlerts();
  }
}
