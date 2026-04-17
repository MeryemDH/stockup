/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';

/* -------------------------------------------------------------------------- */
/*                         Get Product Response DTO                           */
/* -------------------------------------------------------------------------- */

export class GetProductDetailsResponseDto {
  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id: string;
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

  @ApiProperty({ example: 99.99, description: 'Prix du produit' })
  price: number;
  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: {
        cloudinaryId: { type: 'string' },
        url: { type: 'string' },
        order: { type: 'number' },
      },
    },
  })
  images: {
    cloudinaryId: string;
    url: string;
    order: number;
  }[];
}
