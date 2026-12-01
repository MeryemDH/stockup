/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Categories Stats Response                          */
/* -------------------------------------------------------------------------- */

export class CategoriesStatsResponseDto {
  @ApiProperty({ type: Number }) total!: number;
  @ApiProperty({ type: Number }) active!: number;
  @ApiProperty({ type: Number }) popular!: number;
  @ApiProperty({ type: Number }) withProducts!: number;
}
