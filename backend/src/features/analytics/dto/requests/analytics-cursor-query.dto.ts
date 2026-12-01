/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                         Analytics Cursor Query DTO                         */
/* -------------------------------------------------------------------------- */

export class AnalyticsCursorQueryDto {
  @ApiPropertyOptional({ example: '10' })
  @IsOptional()
  @IsString()
  cursor?: string;

  @ApiPropertyOptional({ example: 10, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit = 10;
}
