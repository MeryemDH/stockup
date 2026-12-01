/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { SettingsController } from './settings.controller';
import { DatabaseModule } from 'src/database/database.module';

/* -------------------------------------------------------------------------- */
/*                             Settings Module                                */
/* -------------------------------------------------------------------------- */
@Module({
  imports: [DatabaseModule],
  providers: [SettingsService],
  controllers: [SettingsController],
  exports: [SettingsService],
})
export class SettingsModule {}
