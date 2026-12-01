/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Module } from '@nestjs/common';
import { FavoritesController } from './favorites.controller';
import { FavoritesService } from './favorites.service';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';

/* ************************************************************************ */
/*                                  Module                                  */
/* ************************************************************************ */
@Module({
  controllers: [FavoritesController],
  providers: [FavoritesService, I18nService],
  imports: [DatabaseModule],
  exports: [FavoritesService],
})
export class FavoritesModule {}
