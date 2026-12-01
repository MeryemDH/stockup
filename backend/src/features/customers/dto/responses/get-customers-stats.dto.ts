/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Customers Stats Response                          */
/* -------------------------------------------------------------------------- */

export class CustomersStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) active!: number;
  @ApiProperty({ type: Number }) verified!: number;
  @ApiProperty({ type: Number }) pendingLegal!: number;
}
