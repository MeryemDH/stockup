/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { OrderStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                            Order Item Response DTO                         */
/* -------------------------------------------------------------------------- */
export class OrderItemProductDto {
  @ApiProperty() id: string;
  @ApiProperty() displayProductName: LocalizedTextDto;
  @ApiProperty({ type: [String] }) images: string[];
}

export class OrderItemResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() productId: string;
  @ApiProperty() quantity: number;
  @ApiProperty() unitPrice: number;
  @ApiProperty() unitPriceAfterDiscount: number;
  @ApiProperty() discountAmountPerUnit: number;
  @ApiProperty() subtotalOriginal: number;
  @ApiProperty() subtotalAfterDiscount: number;
  @ApiProperty({ type: OrderItemProductDto }) product: OrderItemProductDto;
}

/* -------------------------------------------------------------------------- */
/*                            Order Summary DTO                               */
/* -------------------------------------------------------------------------- */
export class OrderSummaryDto {
  @ApiProperty() totalOriginal: number;
  @ApiProperty() totalDiscount: number;
  @ApiProperty() totalAmount: number;
  @ApiProperty() itemCount: number;
}

/* -------------------------------------------------------------------------- */
/*                           Create Order Response DTO                        */
/* -------------------------------------------------------------------------- */
export class CreateOrderResponseDto {
  @ApiProperty() id: string;
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber: string;
  @ApiProperty({ enum: OrderStatus }) status: OrderStatus;
  @ApiPropertyOptional({ nullable: true, type: 'string' }) internalNote:
    | string
    | null;
  @ApiProperty({ type: [OrderItemResponseDto] }) items: OrderItemResponseDto[];
  @ApiProperty({ type: OrderSummaryDto }) summary: OrderSummaryDto;
  @ApiProperty() createdAt: Date;
}
