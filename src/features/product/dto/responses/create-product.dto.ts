/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Create Product Response DTO                       */
/* -------------------------------------------------------------------------- */

export class CreateProductResponseDto {
  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id: string;

  @ApiProperty({
    example: 'IN_STOCK',
    description: 'Computed stock status based on quantity',
  })
  @ApiProperty({})
  displayNameId: string;

  @ApiPropertyOptional({})
  descriptionId?: string;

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

  @ApiProperty({
    example: true,
    description: 'Category status',
  })
  isActive: boolean;

  @ApiProperty({
    example: 'IN_STOCK',
    description: 'Computed stock status based on quantity',
  })
  stockStatus: string;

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
