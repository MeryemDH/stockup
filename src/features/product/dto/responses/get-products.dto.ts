/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { ProductFullDto } from './product-full.dto';

/* -------------------------------------------------------------------------- */
/*                     Get All Products Response DTO                          */
/* -------------------------------------------------------------------------- */

export class GetProductsResponseDto extends PaginatedResponseDto<ProductFullDto> {
  @ApiProperty({ type: [ProductFullDto] })
  declare nodes: ProductFullDto[];
}
