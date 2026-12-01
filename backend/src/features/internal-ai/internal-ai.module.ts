import { Module } from '@nestjs/common';
import { CartModule } from 'src/features/cart/cart.module';
import { DatabaseModule } from 'src/database/database.module';
import { RecommendationModule } from 'src/features/recommendation/recommendation.module';
import { InternalAiController } from './internal-ai.controller';
import { InternalAiService } from './internal-ai.service';

@Module({
  imports: [DatabaseModule, CartModule, RecommendationModule],
  controllers: [InternalAiController],
  providers: [InternalAiService],
})
export class InternalAiModule {}
