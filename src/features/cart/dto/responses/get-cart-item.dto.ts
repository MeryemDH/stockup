import { ApiProperty } from '@nestjs/swagger';
import { DiscountType } from 'src/utils/enums';
export class CartItemProductDto {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiProperty() imageUrl: string | null;
  @ApiProperty() originalPrice: number;
  @ApiProperty() stock: number;
  @ApiProperty() maxQuantityPerOrder: number | null;
}

export class CartItemDiscountDto {
  @ApiProperty() promotionId: string;
  @ApiProperty() promotionName: string;
  @ApiProperty({ enum: DiscountType }) discountType: DiscountType;
  @ApiProperty() discountValue: number;
  /** Amount saved on this single unit */
  @ApiProperty() discountAmountPerUnit: number;
}
export class CartItemDto {
  @ApiProperty() id: string;
  @ApiProperty() productId: string;
  @ApiProperty() quantity: number;
  @ApiProperty() product: CartItemProductDto;
  @ApiProperty({ nullable: true }) discount: CartItemDiscountDto | null;

  /* Per-item computed fields */
  @ApiProperty({ description: 'Unit price after discount' })
  unitPriceAfterDiscount: number;

  @ApiProperty({ description: 'quantity × originalPrice' })
  subtotalOriginal: number;

  @ApiProperty({ description: 'quantity × unitPriceAfterDiscount' })
  subtotalAfterDiscount: number;

  @ApiProperty({ description: 'Total discount saved on this item line' })
  subtotalDiscount: number;
}
