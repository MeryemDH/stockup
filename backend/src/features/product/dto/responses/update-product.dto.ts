/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { CreateProductResponseDto } from './create-product.dto';

/* -------------------------------------------------------------------------- */
/*                     Update Product Response DTO                             */
/* -------------------------------------------------------------------------- */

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
