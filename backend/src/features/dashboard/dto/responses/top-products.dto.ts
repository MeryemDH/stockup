/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Top Product Item DTO                            */
/* -------------------------------------------------------------------------- */
export class TopProductItemDto {
  @ApiProperty() id!: string;

  @ApiProperty() name!: string;

  @ApiProperty({ nullable: true, type: String }) imageUrl!: string | null;

  @ApiProperty({ type: Number }) sales!: number;

  @ApiProperty({ type: Number }) revenue!: number;
}

/* -------------------------------------------------------------------------- */
/*                          Top Products Response DTO                         */
/* -------------------------------------------------------------------------- */
export class TopProductsResponseDto {
  @ApiProperty({ type: [TopProductItemDto] }) items!: TopProductItemDto[];
}
