/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                    Get Favorite Product IDs Response DTO                  */
/* -------------------------------------------------------------------------- */
export class GetFavoriteIdsResponseDto {
  @ApiProperty({
    example: ['product-id-1', 'product-id-2'],
    description: 'List of favorite product IDs of the current user',
  })
  productIds!: string[];
}