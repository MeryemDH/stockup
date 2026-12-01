/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { CreateCategoryBodyDto } from '../requests/create-category-body.dto';

/* -------------------------------------------------------------------------- */
/*                           Category Response DTO                            */
/* -------------------------------------------------------------------------- */

export class CreateCategoryResponseDto extends CreateCategoryBodyDto {
  @ApiProperty({
    example: 'clx123abc456def789ghi000',
    description: 'Category unique identifier',
  })
  id: string;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Creation date',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Last update date',
    nullable: true,
  })
  updatedAt: Date;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Last delete date',
    nullable: true,
  })
  deletedAt: Date;

  @ApiProperty({
    example: null,
    description: 'ID of the user who last updated the category',
    nullable: true,
  })
  deletedById: string;
}
