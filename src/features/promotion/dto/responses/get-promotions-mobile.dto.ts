/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { GetProductDetailsResponseDto } from 'src/features/product/dto/responses/get-product.dto';

/* -------------------------------------------------------------------------- */
/*                     Get Mobile Promotions Response DTO                     */
/* -------------------------------------------------------------------------- */

export class GetMobilePromotionsResponseDto extends GetMobileResponseDto<GetProductDetailsResponseDto> {
  @ApiProperty({ type: [GetProductDetailsResponseDto] })
  declare nodes: GetProductDetailsResponseDto[];
}
