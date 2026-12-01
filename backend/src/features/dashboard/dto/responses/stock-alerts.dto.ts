/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { StockStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                                Stock Alert Product Item                               */
/* -------------------------------------------------------------------------- */
export class StockAlertProductDto {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ type: Number }) stock!: number;
  @ApiProperty({ enum: ['LOW_STOCK', 'OUT_OF_STOCK'] })
  stockStatus!: Extract<StockStatus, 'LOW_STOCK' | 'OUT_OF_STOCK'>;
  @ApiProperty({ nullable: true, type: String }) imageUrl!: string | null;
}

export class StockAlertsResponseDto {
  @ApiProperty({ type: Number }) totalAlerts!: number;
  @ApiProperty({ type: Number }) lowStock!: number;
  @ApiProperty({ type: Number }) outOfStock!: number;
  @ApiProperty({ type: [StockAlertProductDto] })
  products!: StockAlertProductDto[];
}
