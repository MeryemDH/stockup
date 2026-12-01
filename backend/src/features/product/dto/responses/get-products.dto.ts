/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { UpdateProductsResponseDto } from './update-product.dto';

/* -------------------------------------------------------------------------- */
/*                     Get All Products Response DTO                          */
/* -------------------------------------------------------------------------- */

export class GetProductsResponseDto extends PaginatedResponseDto<UpdateProductsResponseDto> {
  @ApiProperty({ type: [UpdateProductsResponseDto] })
  declare nodes: UpdateProductsResponseDto[];
}
