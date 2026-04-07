/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/features/category/dto/responses/get-category.dto';

/* -------------------------------------------------------------------------- */
/*                         Get Product Response DTO                           */
/* -------------------------------------------------------------------------- */

export class GetProductDetailsResponseDto {
  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id: string;

  @ApiProperty({
    example: 'uuid-display-name-id',
    description: 'ID du nom affiché (i18n)',
  })
  displayNameId: string;

  @ApiPropertyOptional({
    example: 'uuid-description-id',
    description: 'ID de la description (i18n)',
  })
  descriptionId?: string;

  @ApiProperty({
    example: 'IN_STOCK',
    description: 'Computed stock status based on quantity',
  })
  stockStatus: string;

  @ApiProperty({
    description: 'Product price (must be >= 0)',
    example: 1199.99,
    minimum: 0,
  })
  price: number;

  @ApiProperty({
    description: 'Available stock quantity (must be >= 0)',
    example: 50,
    minimum: 0,
  })
  stock: number;

  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  updatedAt: Date;
  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
      },
    },
  })
  categories: {
    id: string;
    name: string;
  }[];

  @ApiProperty({
    example: true,
    description: 'Indique si le produit est actif ou non',
  })
  isActive: boolean;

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
