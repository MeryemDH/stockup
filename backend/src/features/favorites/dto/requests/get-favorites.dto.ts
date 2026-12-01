/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumberString, IsOptional, IsString } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                           Get Favorites Query DTO                         */
/* -------------------------------------------------------------------------- */
export class GetFavoritesQueryDto {
  @ApiPropertyOptional({
    example: 'cmmlvw4ku0002wgv1ymbgds61',
    description: 'Cursor favorite id for next page',
  })
  @IsOptional()
  @IsString()
  cursor?: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Number of favorites to load',
  })
  @IsOptional()
  @IsNumberString()
  limit?: string;
}