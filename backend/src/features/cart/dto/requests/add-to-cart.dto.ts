/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsString, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Add To Cart Request DTO                            */
/* -------------------------------------------------------------------------- */
export class AddToCartDto {
  @ApiProperty({ example: 'clx123abc', description: 'Product ID to add' })
  @IsString()
  productId!: string;

  @ApiProperty({ example: 1, minimum: 1, maximum: 100 })
  @IsInt()
  @Min(1)
  quantity!: number;
}
