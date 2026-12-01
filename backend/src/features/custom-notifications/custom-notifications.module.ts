/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { NotificationsModule } from '../notifications/notifications.module';
import { CustomNotificationsController } from './custom-notifications.controller';
import { CustomNotificationsService } from './custom-notifications.service';

/* -------------------------------------------------------------------------- */
/*                       Custom Notifications Module                      */
/* -------------------------------------------------------------------------- */
@Module({
  imports: [DatabaseModule, NotificationsModule],
  controllers: [CustomNotificationsController],
  providers: [CustomNotificationsService, I18nService],
})
export class CustomNotificationsModule {}
