/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                             Low Stock Item DTO                             */
/* -------------------------------------------------------------------------- */
export class LowStockItemDto {
  @ApiProperty() id!: string;

  @ApiProperty() name!: string;

  @ApiProperty({ type: Number }) stock!: number;

  @ApiProperty({ type: Number }) lowStockThreshold!: number;

  @ApiProperty({ nullable: true, type: String }) imageUrl!: string | null;
}

/* -------------------------------------------------------------------------- */
/*                             Dead Stock Item DTO                            */
/* -------------------------------------------------------------------------- */
export class DeadStockItemDto {
  @ApiProperty() id!: string;

  @ApiProperty() name!: string;

  @ApiProperty({ type: Number }) stock!: number;

  @ApiProperty({ nullable: true, type: String }) imageUrl!: string | null;

  @ApiProperty({ nullable: true, type: Date }) lastSaleDate!: Date | null;
}

/* -------------------------------------------------------------------------- */
/*                            Stock Panel Response DTO                        */
/* -------------------------------------------------------------------------- */
export class StockPanelResponseDto {
  @ApiProperty({ type: [LowStockItemDto] }) lowStock!: LowStockItemDto[];

  @ApiProperty({ type: [DeadStockItemDto] }) deadStock!: DeadStockItemDto[];
}
