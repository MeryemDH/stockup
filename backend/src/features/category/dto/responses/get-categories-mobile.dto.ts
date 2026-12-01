/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { GetCategoryDetailsResponseDto } from './get-category.dto';
/*-------------------------------------------------------------------------- */
/*                            Get Mobile Products                            */
/* -------------------------------------------------------------------------- */

export class GetMobileCategoriesResponseDto extends GetMobileResponseDto<GetCategoryDetailsResponseDto> {
  @ApiProperty({ type: [GetCategoryDetailsResponseDto] })
  declare nodes: GetCategoryDetailsResponseDto[];
}
