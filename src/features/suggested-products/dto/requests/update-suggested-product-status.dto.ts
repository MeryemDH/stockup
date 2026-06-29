/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

/* ************************************************************************ */
/*                                   DTO                                    */
/* ************************************************************************ */
export class UpdateSuggestedProductStatusDto {
  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isRead?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isDone?: boolean;
}
