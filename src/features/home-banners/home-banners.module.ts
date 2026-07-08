import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { HomeBannersController } from './home-banners.controller';
import { HomeBannersService } from './home-banners.service';

@Module({
  imports: [DatabaseModule],
  controllers: [HomeBannersController],
  providers: [HomeBannersService],
})
export class HomeBannersModule {}
