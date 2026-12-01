/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Module } from '@nestjs/common';
import { DiscountsService } from './discounts.service';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { DatabaseModule } from 'src/database/database.module';
import { DiscountsController } from './discounts.controller';

@Module({
  imports: [DatabaseModule],
  providers: [DiscountsService, I18nService],
  controllers: [DiscountsController],
})
export class DiscountsModule {}
