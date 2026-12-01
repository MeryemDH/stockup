/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Category Response DTO                            */
/* -------------------------------------------------------------------------- */

export class CreateCategoryResponseDto {
  @ApiProperty({
    example: 'clx123abc456def789ghi000',
    description: 'Category unique identifier',
  })
  id!: string;

  @ApiProperty({})
  displayNameId!: string;

  @ApiPropertyOptional({})
  descriptionId?: string;

  @ApiProperty({
    example: true,
    description: 'Category status',
  })
  isActive!: boolean;

  @ApiProperty({
    example: true,
    description: 'Category popularity status',
  })
  isPopular!: boolean;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Creation date',
  })
  createdAt!: Date;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Last update date',
    nullable: true,
  })
  updatedAt!: Date;
}
