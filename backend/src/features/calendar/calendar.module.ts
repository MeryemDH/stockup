import { Module } from '@nestjs/common';
import { CalendarService } from './calendar.service';
import { CalendarController } from './calendar.controller';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';

@Module({
  imports: [DatabaseModule],
  providers: [CalendarService, I18nService],
  controllers: [CalendarController],
})
export class CalendarModule {}
