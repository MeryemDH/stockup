/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { RecommendationController } from './recommendation.controller';
import { RecommendationService } from './recommendation.service';

/* -------------------------------------------------------------------------- */
/*                          Recommendation Module                             */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [RecommendationController],
  providers: [RecommendationService],
  exports: [RecommendationService],
})
export class RecommendationModule {}
