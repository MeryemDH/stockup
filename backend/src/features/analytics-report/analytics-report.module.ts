/* ************************************************************************** */
/*                        Analytics Report Module                             */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { DashboardModule } from 'src/features/dashboard/dashboard.module';
import { MailModule } from 'src/common/modules/mail/mail.module';
import { AnalyticsReportService } from './analytics-report.service';
import { AnalyticsReportController } from './analytics-report.controller';

/* -------------------------------------------------------------------------- */
/*                                Module                                      */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule, DashboardModule, MailModule],
  controllers: [AnalyticsReportController],
  providers: [AnalyticsReportService],
})
export class AnalyticsReportModule {}
