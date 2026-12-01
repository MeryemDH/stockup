/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Category Response DTO                            */
/* -------------------------------------------------------------------------- */

export class CategoryResponseDto {
  @ApiProperty({
    example: 'clx123abc456def789ghi000',
    description: 'Category unique identifier',
  })
  id: string;

  @ApiProperty({
    example: 'Beverages',
    description: 'Category name',
  })
  name: string;

  @ApiPropertyOptional({
    example: 'All drinks and beverages',
    description: 'Category description',
    nullable: true,
  })
  description?: string | null;

  @ApiProperty({
    example: true,
    description: 'Category active status',
  })
  isActive: boolean;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Creation date',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Last update date',
  })
  updatedAt: Date;
}