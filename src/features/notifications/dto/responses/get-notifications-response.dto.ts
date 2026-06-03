/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { NotificationDto } from './notification.dto';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
/* -------------------------------------------------------------------------- */
/*                         Get Notifications Response DTO                         */
/* -------------------------------------------------------------------------- */
export class GetNotificationsResponseDto extends GetMobileResponseDto<NotificationDto> {
  @ApiProperty({ type: [NotificationDto] }) declare nodes: NotificationDto[];
}
