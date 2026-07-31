/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Stock Rotation Item DTO                          */
/* -------------------------------------------------------------------------- */
export class StockRotationItemDto {
  @ApiProperty() category!: string;

  @ApiProperty({ type: Number }) rotationDays!: number;
}

/* -------------------------------------------------------------------------- */
/*                          Stock Rotation Response DTO                       */
/* -------------------------------------------------------------------------- */
export class StockRotationResponseDto {
  @ApiProperty({ type: [StockRotationItemDto] }) items!: StockRotationItemDto[];
}
