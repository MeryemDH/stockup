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
  ): Promise<RecentActivityResponseDto> {
    return this.dashboardService.getRecentActivity(
      user.role as Role,
      limit ? Math.min(parseInt(limit, 10), 50) : 15,
      page ? Math.max(parseInt(page, 10), 1) : 1,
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
