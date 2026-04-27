import { ApiProperty } from '@nestjs/swagger';
import { CartItemDto } from './get-cart-item.dto';
import { CartSummaryDto } from './cart-sammary.dto';

export class AddToCartResponseDto {
  @ApiProperty() id: string;
  @ApiProperty({ type: [CartItemDto] }) items: CartItemDto[];
  @ApiProperty() summary: CartSummaryDto;
  @ApiProperty() updatedAt: Date;
}
