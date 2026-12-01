/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { NotificationListener } from './listeners/notification.listener';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { FcmProvider } from './providers/fcm.provider';
import { SseProvider } from './providers/sse.provider';

/* -------------------------------------------------------------------------- */
/*                          Notifications Module                              */
/* -------------------------------------------------------------------------- */

@Module({
  imports: [DatabaseModule],
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    FcmProvider,
    SseProvider,
    NotificationListener,
  ],
  exports: [NotificationsService, FcmProvider],
})
export class NotificationsModule {}
