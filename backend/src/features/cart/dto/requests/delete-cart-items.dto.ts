/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsArray, IsString, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Delete Cart Items Request DTO                      */
/* -------------------------------------------------------------------------- */
export class deleteCartItemsBodyDto {
  @ApiProperty({
    type: [String],
    description: 'Array of cart item IDs to remove',
  })
  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1)
  cartItemIds!: string[];
}
