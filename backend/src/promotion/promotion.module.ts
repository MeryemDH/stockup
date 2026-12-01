/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Module } from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { PromotionController } from './promotion.controller';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [PromotionService, I18nService],
  controllers: [PromotionController],
})
export class PromotionModule {}
