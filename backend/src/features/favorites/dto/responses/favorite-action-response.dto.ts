/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                       Favorite Action Response DTO                        */
/* -------------------------------------------------------------------------- */
export class FavoriteActionResponseDto {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiProperty({ example: 'Product added to favorites successfully' })
  message!: string;
}