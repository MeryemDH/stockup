/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
/* -------------------------------------------------------------------------- */
/*                               Cart Module                                  */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  providers: [CartService, I18nService],
  controllers: [CartController],
})
export class CartModule {}
