import { Module } from '@nestjs/common';
import { UploadModule } from 'src/common/modules/upload/upload.module';
import { DatabaseModule } from 'src/database/database.module';
import { HomeBannersController } from './home-banners.controller';
import { HomeBannersService } from './home-banners.service';

@Module({
  imports: [DatabaseModule, UploadModule],
  controllers: [HomeBannersController],
  providers: [HomeBannersService],
})
export class HomeBannersModule {}
