/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';

/* -------------------------------------------------------------------------- */
/*                             Analytics Module                            */
/* -------------------------------------------------------------------------- */
@Module({
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
