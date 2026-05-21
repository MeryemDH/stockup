import { ApiProperty } from '@nestjs/swagger';
import { MobilePageInfoDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { NotificationDto } from './notification.dto';

export class GetNotificationsResponseDto {
  @ApiProperty({ type: MobilePageInfoDto }) pageInfo: MobilePageInfoDto;
  @ApiProperty({ type: [NotificationDto] }) nodes: NotificationDto[];
}
