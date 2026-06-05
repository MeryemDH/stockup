/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Discounts Stats Response                          */
/* -------------------------------------------------------------------------- */

export class DiscountsStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) active!: number;
  @ApiProperty({ type: Number }) scheduled!: number;
  @ApiProperty({ type: Number }) expired!: number;
}
