/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { CartItemDto } from './get-cart-item.dto';

/* -------------------------------------------------------------------------- */
/*                             Get Cart Response DTO                          */
/* -------------------------------------------------------------------------- */

// DTO representing the summary of the cart, including totals and item count
export class CartSummaryDto {
  @ApiProperty({ description: 'Sum of all originalPrice × quantity' })
  totalOriginal!: number;

  @ApiProperty({ description: 'Sum of all discounts across items' })
  totalDiscount!: number;

  @ApiProperty({ description: 'Amount to pay after all discounts' })
  totalAfterDiscount!: number;

  @ApiProperty() itemCount!: number;

  @ApiProperty({
    type: Number,
    nullable: true,
    description: 'Minimum order amount required to place an order',
  })
  minOrderAmount!: number | null;
}

// DTO representing the response for fetching the cart, including paginated items and summary
export class GetMobileCartResponseDto extends GetMobileResponseDto<CartItemDto> {
  @ApiProperty({ type: [CartItemDto] })
  declare nodes: CartItemDto[];
  @ApiProperty()
  summary!: CartSummaryDto;
}
