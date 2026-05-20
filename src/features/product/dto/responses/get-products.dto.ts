/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
<<<<<<< HEAD
import { ProductFullDto } from './product-full.dto';
=======
import { UpdateProductsResponseDto } from './update-product.dto';
>>>>>>> origin/main

/* -------------------------------------------------------------------------- */
/*                     Get All Products Response DTO                          */
/* -------------------------------------------------------------------------- */

<<<<<<< HEAD
export class GetProductsResponseDto extends PaginatedResponseDto<ProductFullDto> {
  @ApiProperty({ type: [ProductFullDto] })
  declare nodes: ProductFullDto[];
=======
export class GetProductsResponseDto extends PaginatedResponseDto<UpdateProductsResponseDto> {
  @ApiProperty({ type: [UpdateProductsResponseDto] })
  declare nodes: UpdateProductsResponseDto[];
>>>>>>> origin/main
}
