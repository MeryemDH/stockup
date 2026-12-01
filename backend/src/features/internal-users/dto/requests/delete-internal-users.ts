/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString, ArrayNotEmpty } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                         Delete Internal Users DTO                         */
/* -------------------------------------------------------------------------- */
export class DeleteInternalUsersBodyDto {
  @ApiProperty()
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  internalUserIds!: string[];
}
