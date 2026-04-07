/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
/* -------------------------------------------------------------------------- */
/*                               Category Module                              */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [CategoryController],
  providers: [CategoryService, I18nService],
})
export class CategoryModule {}
