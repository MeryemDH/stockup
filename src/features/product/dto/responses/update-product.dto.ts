/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
<<<<<<< HEAD
import { ProductFullDto } from './product-full.dto';
=======
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { CreateProductResponseDto } from './create-product.dto';
>>>>>>> origin/main

/* -------------------------------------------------------------------------- */
/*                     Update Product Response DTO                             */
/* -------------------------------------------------------------------------- */

<<<<<<< HEAD
// update-product.dto.ts
export class UpdateProductsResponseDto extends ProductFullDto {}
=======
export class UpdateProductsResponseDto extends CreateProductResponseDto {
  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de produit avec traductions',
  })
  productDisplayName: LocalizedTextDto;

  @ApiPropertyOptional({
    type: LocalizedTextDto,
    description: 'Description avec traductions',
  })
  description?: LocalizedTextDto;
}
>>>>>>> origin/main
