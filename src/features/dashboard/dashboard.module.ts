/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

/* -------------------------------------------------------------------------- */
/*                             Dashboard Module                               */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
