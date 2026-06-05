/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { SettingsModule } from 'src/features/settings/settings.module';
/* -------------------------------------------------------------------------- */
/*                               Cart Module                                  */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule, SettingsModule],
  providers: [CartService, I18nService],
  controllers: [CartController],
  exports: [CartService],
})
export class CartModule {}
