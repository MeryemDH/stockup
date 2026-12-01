/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { DatabaseModule } from 'src/database/database.module';

/* -------------------------------------------------------------------------- */
/*                              Product Module                               */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [ProductController],
  providers: [ProductService, I18nService],
})
export class ProductModule {}
