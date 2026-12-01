/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Orders Stats Response                            */
/* -------------------------------------------------------------------------- */

export class OrdersStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) pending!: number;
  @ApiProperty({ type: Number }) confirmed!: number;
  @ApiProperty({ type: Number }) shipped!: number;
  @ApiProperty({ type: Number }) delivered!: number;
  @ApiProperty({ type: Number }) cancelled!: number;
  @ApiProperty({ type: Number }) refunded!: number;
}
