/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { SettingsModule } from 'src/features/settings/settings.module';

/* -------------------------------------------------------------------------- */
/*                              Orders Module                                 */
/* -------------------------------------------------------------------------- */
@Module({
  imports: [DatabaseModule, SettingsModule],
  providers: [OrdersService, I18nService],
  controllers: [OrdersController],
})
export class OrdersModule {}
