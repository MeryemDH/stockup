/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                     Custom Notifications Stats Response                     */
/* -------------------------------------------------------------------------- */

export class CustomNotificationsStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) scheduled!: number;
  @ApiProperty({ type: Number }) sent!: number;
  @ApiProperty({ type: Number }) failed!: number;
}
