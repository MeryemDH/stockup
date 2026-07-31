/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Category Sales DTO                              */
/* -------------------------------------------------------------------------- */

export class CategorySalesItemDto {
  @ApiProperty() name!: string;
  @ApiProperty({ type: Number }) percentage!: number;
}

export class CategorySalesResponseDto {
  @ApiProperty({ type: [CategorySalesItemDto] }) items!: CategorySalesItemDto[];
}
