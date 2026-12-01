/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { MobilePageInfoDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';

/* -------------------------------------------------------------------------- */
/*                          Dead Stock Cursor Item DTO                        */
/* -------------------------------------------------------------------------- */
export class DeadStockCursorItemDto {
  @ApiProperty() id!: string;

  @ApiProperty() name!: string;

  @ApiProperty({ type: Number }) stock!: number;

  @ApiProperty({ nullable: true, type: String }) imageUrl!: string | null;

  @ApiProperty({ nullable: true, type: Date }) lastSaleDate!: Date | null;

  @ApiProperty({ nullable: true, type: String }) category!: string | null;
}

/* -------------------------------------------------------------------------- */
/*                         Dead Stock Cursor Response DTO                     */
/* -------------------------------------------------------------------------- */
export class DeadStockCursorResponseDto {
  @ApiProperty({ type: MobilePageInfoDto }) pageInfo!: MobilePageInfoDto;

  @ApiProperty({ type: [DeadStockCursorItemDto] })
  nodes!: DeadStockCursorItemDto[];

  @ApiProperty({ type: Number }) total!: number;
}
