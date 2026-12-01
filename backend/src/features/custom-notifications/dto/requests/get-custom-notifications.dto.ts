import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { CustomNotificationStatus } from '@prisma/client';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';

export class GetCustomNotificationsDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: CustomNotificationStatus })
  @IsOptional()
  @IsEnum(CustomNotificationStatus)
  status?: CustomNotificationStatus;

  @ApiPropertyOptional({ example: 'Offre' })
  @IsOptional()
  @IsString()
  search?: string;
}
