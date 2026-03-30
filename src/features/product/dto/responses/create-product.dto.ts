/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, OmitType } from '@nestjs/swagger';
import { CreateProductBodyDto } from '../requests/create-product.dto';

/* -------------------------------------------------------------------------- */
/*                          Create Product Response DTO                       */
/* -------------------------------------------------------------------------- */

export class CreateProductResponseDto extends OmitType(CreateProductBodyDto, [
  'categoryIds',
]) {
  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id: string;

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
        id: { type: 'string' },
        cloudinaryId: { type: 'string' },
        url: { type: 'string' },
        order: { type: 'number' },
      },
    },
  })
  images: {
    id: string;
    cloudinaryId: string;
    url: string;
    order: number;
  }[];
}
