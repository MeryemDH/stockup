/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-query.dto';

/* -------------------------------------------------------------------------- */
/*                         Get Notifications Query DTO                         */
/* -------------------------------------------------------------------------- */
export class GetNotificationsQueryDto extends GetMobileQueryDto {
  @ApiPropertyOptional({ description: 'Return only unread notifications' })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean()
  unreadOnly?: boolean;
}
