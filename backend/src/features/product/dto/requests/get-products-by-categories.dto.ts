/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { IsArray, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { PAGINATION } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                   Get Products By Categories Query DTO                     */
/* -------------------------------------------------------------------------- */

export class GetProductsByCategoriesQueryDto {
  @ApiPropertyOptional({
    description:
      'List of category IDs to filter by. Omit or leave empty to return all categories.',
    type: [String],
    example: ['cat-id-1', 'cat-id-2'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }) => {
    if (!value) return undefined;
    return Array.isArray(value) ? value : [value];
  })
  categoryIds?: string[];

  @ApiPropertyOptional({
    description: 'Full-text search on product name',
    example: 'café',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Cursor ID for pagination (last seen product ID)',
    example: 'clxyz...',
  })
  @IsOptional()
  @IsString()
  cursor?: string;

  @ApiPropertyOptional({ description: 'Number of items per page', example: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = PAGINATION.DEFAULT_LIMIT;
}
