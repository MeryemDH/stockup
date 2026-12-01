/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                       Get Recommendations Query DTO                         */
/* -------------------------------------------------------------------------- */

export class GetRecommendationsQueryDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Page number',
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    example: 10,
    description: 'Number of recommendations per page',
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 10;

  @ApiPropertyOptional({
    example: 'clx-user-id',
    description: 'Filter recommendations by user ID — dashboard only',
  })
  @IsOptional()
  @IsString()
  userId?: string;
}