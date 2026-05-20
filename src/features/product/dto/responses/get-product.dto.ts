/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
<<<<<<< HEAD
import { DiscountProductDto } from 'src/common/dto/responses/discout.dto';
=======
>>>>>>> origin/main
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { StockStatus } from 'src/utils/enums';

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

  @ApiProperty({ enum: StockStatus, description: 'Statut de stock du produit' })
  stockStatus: StockStatus;

<<<<<<< HEAD
  @ApiProperty({ example: 100, description: 'Quantité en stock' })
  stock: number;

  @ApiProperty({ example: 10, description: 'Quantité maximale par commande' })
  maxQuantityPerOrder: number | null;

=======
>>>>>>> origin/main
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
<<<<<<< HEAD
  @ApiProperty({})
  discount: DiscountProductDto;
=======
>>>>>>> origin/main
}
