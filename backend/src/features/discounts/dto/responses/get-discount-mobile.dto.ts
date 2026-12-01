/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { GetProductDetailsResponseDto } from 'src/features/product/dto/responses/get-product.dto';

/* -------------------------------------------------------------------------- */
/*                     Get Mobile Discounts Response DTO                     */
/* -------------------------------------------------------------------------- */

export class GetMobileDiscountsResponseDto extends GetMobileResponseDto<GetProductDetailsResponseDto> {
  @ApiProperty({ type: [GetProductDetailsResponseDto] })
  declare nodes: GetProductDetailsResponseDto[];
}
