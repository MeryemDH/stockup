/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PAGINATION } from 'src/utils/constants';
import { LanguageCode } from 'src/utils/enums';

/*---------------------------------------------------------------------------- */
/*                            Get Mobile Query                                */
/* -------------------------------------------------------------------------- */
export class GetMobileQueryDto {
  @ApiPropertyOptional({ example: '507f1f77bcf86cd799439011' })
  @IsOptional()
  @IsString()
  cursor?: string;

  @ApiPropertyOptional({ example: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = PAGINATION.DEFAULT_LIMIT;

  @ApiPropertyOptional({ example: 'élec' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ example: 'FR', enum: LanguageCode })
  @IsOptional()
  @IsEnum(LanguageCode)
  lang?: LanguageCode;
}

/*----------------------------------------------------------------------------*/
/*                            Get Mobile Query extended                       */
/* -------------------------------------------------------------------------- */

export class GetMobileQueryWithCategoryDto extends GetMobileQueryDto {
  @ApiPropertyOptional({ example: 'Informatique' })
  @IsOptional()
  @IsString()
  category?: string;
}
