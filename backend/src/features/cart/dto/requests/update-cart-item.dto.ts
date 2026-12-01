/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/* --------------------------------------------------------------------------*/
/*                         Update Cart Item Request DTO                      */
/* --------------------------------------------------------------------------*/
export class UpdateCartItemDto {
  @ApiProperty({ example: 2, minimum: 1, maximum: 100 })
  @IsInt()
  @Min(1)
  @Max(100)
  quantity: number;
}
