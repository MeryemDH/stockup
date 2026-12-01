/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { GetProductDetailsResponseDto } from './get-product.dto';

/* -------------------------------------------------------------------------- */
/*                   Get Products By Categories Response DTO                  */
/* -------------------------------------------------------------------------- */

export class GetProductsByCategoriesResponseDto extends GetMobileResponseDto<GetProductDetailsResponseDto> {
  @ApiProperty({ type: [GetProductDetailsResponseDto] })
  declare nodes: GetProductDetailsResponseDto[];
}
