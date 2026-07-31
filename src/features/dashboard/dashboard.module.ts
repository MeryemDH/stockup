/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { CustomerDashboardService } from './customer-dashboard.service';
import { OrderDashboardService } from './order-dashboard.service';
import { ProductDashboardService } from './product-dashboard.service';
import { OverviewDashboardService } from './overview-dashboard.service';

/* -------------------------------------------------------------------------- */
/*                             Dashboard Module                               */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [DashboardController],
  providers: [
    DashboardService,
    CustomerDashboardService,
    OrderDashboardService,
    ProductDashboardService,
    OverviewDashboardService,
  ],
  exports: [
    DashboardService,
    CustomerDashboardService,
    OrderDashboardService,
    ProductDashboardService,
    OverviewDashboardService,
  ],
})
export class DashboardModule {}
