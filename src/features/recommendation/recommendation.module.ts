/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { RecommendationController } from './recommendation.controller';
import { RecommendationService } from './recommendation.service';
import { RecommendationJobService } from './recommendation-job.service';
import { RecommendationJobProcessor } from './recommendation-job.processor';
import { RecommendationListener } from './listeners/recommendation.listener';
/* -------------------------------------------------------------------------- */
/*                          Recommendation Module                             */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [RecommendationController],
  providers: [
    RecommendationService,
    RecommendationJobService,
    RecommendationJobProcessor,
    RecommendationListener,
  ],
  exports: [RecommendationService, RecommendationJobService],
})
export class RecommendationModule {}
