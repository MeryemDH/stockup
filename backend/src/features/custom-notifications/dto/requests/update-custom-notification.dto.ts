import { PartialType } from '@nestjs/swagger';
import { CreateCustomNotificationDto } from './create-custom-notification.dto';

export class UpdateCustomNotificationDto extends PartialType(
  CreateCustomNotificationDto,
) {}
