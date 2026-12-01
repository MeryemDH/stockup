/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { SuggestedProductsService } from './suggested-products.service';
import { SuggestedProductsController } from './suggested-products.controller';

/* -------------------------------------------------------------------------- */
/*                        SuggestedProducts Module                            */
/* -------------------------------------------------------------------------- */
@Module({
  imports: [DatabaseModule],
  providers: [SuggestedProductsService],
  controllers: [SuggestedProductsController],
})
export class SuggestedProductsModule {}
