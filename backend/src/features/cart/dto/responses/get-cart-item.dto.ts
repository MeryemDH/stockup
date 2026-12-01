/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { ProductImageDto } from 'src/features/product/dto/requests/create-product.dto';
import { DiscountType } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                             Cart Item DTOs                                 */
/* -------------------------------------------------------------------------- */

/// DTO representing the product details within a cart item
export class CartItemProductResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() displayProductName!: LocalizedTextDto;
  @ApiProperty() images!: ProductImageDto[];
  @ApiProperty() originalPrice!: number;
  @ApiProperty() stock!: number;
  @ApiProperty({ nullable: true })
  saleUnit!: string | null;
  @ApiProperty({ nullable: true, type: Number }) maxQuantityPerOrder!:
    | number
    | null;
}

// DTO representing a cart item, including product details and any applied discount
export class CartItemDiscountDto {
  @ApiProperty() discountId!: string;
  @ApiProperty({ enum: DiscountType }) discountType!: DiscountType;
  @ApiProperty() discountValue!: number;
  @ApiProperty() discountAmountPerUnit!: number;
}

// DTO representing a cart item, including product details and any applied discount
export class CartItemDto {
  @ApiProperty() id!: string;
  @ApiProperty() productId!: string;
  @ApiProperty() quantity!: number;
  @ApiProperty() product!: CartItemProductResponseDto;
  @ApiProperty({ nullable: true, type: CartItemDiscountDto })
  discount!: CartItemDiscountDto | null;
  @ApiProperty() unitPriceAfterDiscount!: number;
  @ApiProperty() subtotalOriginal!: number;
  @ApiProperty() subtotalAfterDiscount!: number;
  @ApiProperty() subtotalDiscount!: number;
}
