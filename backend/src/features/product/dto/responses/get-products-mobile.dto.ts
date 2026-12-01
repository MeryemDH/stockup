/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
import { GetProductDetailsResponseDto } from './get-product.dto';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
/*-------------------------------------------------------------------------- */
/*                            Get Mobile Products                            */
/* -------------------------------------------------------------------------- */

export class GetMobileProductsResponseDto extends GetMobileResponseDto<GetProductDetailsResponseDto> {
  @ApiProperty({ type: [GetProductDetailsResponseDto] })
  declare nodes: GetProductDetailsResponseDto[];
}
