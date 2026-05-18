import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { CustomNotificationDto } from './update-custom-notification.dto';

export class GetCustomNotificationsResponseDto extends PaginatedResponseDto<CustomNotificationDto> {
  @ApiProperty({ type: [CustomNotificationDto] })
  declare nodes: CustomNotificationDto[];
}
