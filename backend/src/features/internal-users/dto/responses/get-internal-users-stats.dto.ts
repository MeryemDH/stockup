/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                        Internal Users Stats Response                        */
/* -------------------------------------------------------------------------- */

export class InternalUsersStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) active!: number;
  @ApiProperty({ type: Number }) admins!: number;
  @ApiProperty({ type: Number }) support!: number;
}
