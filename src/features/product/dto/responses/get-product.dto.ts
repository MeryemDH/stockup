/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DiscountProductDto } from 'src/common/dto/responses/discout.dto';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { SaleUnit, StockStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                         Get Product Response DTO                           */
/* -------------------------------------------------------------------------- */

export class GetProductDetailsResponseDto {
  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id!: string;
  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de produit avec traductions',
  })
  productDisplayName!: LocalizedTextDto;

  @ApiPropertyOptional({
    type: LocalizedTextDto,
    description: 'Description avec traductions',
  })
  description?: LocalizedTextDto;

  @ApiProperty({ enum: StockStatus, description: 'Statut de stock du produit' })
  stockStatus!: StockStatus;

  @ApiProperty({
    enum: SaleUnit,
    example: SaleUnit.PIECE,
    description: 'Unit of sale: PIECE or BOX',
  })
  saleUnit!: SaleUnit;

  @ApiProperty({ example: 100, description: 'Quantité en stock' })
  stock!: number;

  @ApiProperty({ example: 10, description: 'Quantité maximale par commande' })
  maxQuantityPerOrder!: number | null;

  @ApiProperty({ example: 99.99, description: 'Prix du produit' })
  price!: number;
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
  images!: {
    cloudinaryId: string;
    url: string;
    order: number;
  }[];
  @ApiProperty({})
  discount!: DiscountProductDto;
}
