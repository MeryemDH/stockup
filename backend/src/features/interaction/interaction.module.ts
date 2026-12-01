/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { InteractionController } from './interaction.controller';
import { InteractionService } from './interaction.service';
import { RecommendationModule } from '../recommendation/recommendation.module';

/* -------------------------------------------------------------------------- */
/*                           Interaction Module                               */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule, RecommendationModule],
  controllers: [InteractionController],
  providers: [InteractionService],
  exports: [InteractionService],
})
export class InteractionModule {}
