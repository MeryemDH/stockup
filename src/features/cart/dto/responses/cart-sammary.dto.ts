import { ApiProperty } from '@nestjs/swagger';

export class CartSummaryDto {
  @ApiProperty({ description: 'Sum of all originalPrice × quantity' })
  totalOriginal: number;

  @ApiProperty({ description: 'Sum of all discounts across items' })
  totalDiscount: number;

  @ApiProperty({ description: 'Amount to pay after all discounts' })
  totalAfterDiscount: number;

  @ApiProperty() itemCount: number;
}
