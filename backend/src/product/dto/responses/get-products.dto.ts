/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { GetProductDetailsResponseDto } from './get-product.dto';

/* -------------------------------------------------------------------------- */
/*                     Get All Products Response DTO                          */
/* -------------------------------------------------------------------------- */

export class GetProductsResponseDto extends PaginatedResponseDto<GetProductDetailsResponseDto> {
  @ApiProperty({ type: [GetProductDetailsResponseDto] })
  declare nodes: GetProductDetailsResponseDto[];
}
