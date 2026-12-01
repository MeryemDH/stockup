/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import cloudinaryConfig from 'src/config/cloudinairy.config';

/* -------------------------------------------------------------------------- */
/*                                 Upload Module                                  */
/* -------------------------------------------------------------------------- */
@Module({
  imports: [ConfigModule.forFeature(cloudinaryConfig)],
  controllers: [UploadController],
  providers: [UploadService],
  exports: [UploadService],
})
export class UploadModule {}
