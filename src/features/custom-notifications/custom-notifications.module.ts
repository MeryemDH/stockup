import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { CustomNotificationsController } from './custom-notifications.controller';
import { CustomNotificationsService } from './custom-notifications.service';

@Module({
  imports: [DatabaseModule, NotificationsModule],
  controllers: [CustomNotificationsController],
  providers: [CustomNotificationsService],
})
export class CustomNotificationsModule {}
