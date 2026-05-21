/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { CartItemDto } from './get-cart-item.dto';
import { CartSummaryDto } from './get-cart.dto';

/* -------------------------------------------------------------------------- */
/*                         Add To Cart Response DTO                          */
/* -------------------------------------------------------------------------- */
export class AddToCartResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty({ type: [CartItemDto] }) items!: CartItemDto[];
  @ApiProperty() summary!: CartSummaryDto;
  @ApiProperty() updatedAt!: Date;
}
