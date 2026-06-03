/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsString } from 'class-validator';

export class DeleteNotificationsDto {
  @ApiProperty({ type: [String], example: ['id1', 'id2'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  notificationsIds!: string[];
}
