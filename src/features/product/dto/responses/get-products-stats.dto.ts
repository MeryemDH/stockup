/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Products Stats Response                           */
/* -------------------------------------------------------------------------- */

export class ProductsStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) active!: number;
  @ApiProperty({ type: Number }) lowStock!: number;
  @ApiProperty({ type: Number }) outOfStock!: number;
}
