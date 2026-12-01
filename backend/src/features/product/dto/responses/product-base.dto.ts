/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { SaleUnit } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                         Product Category DTO                               */
/* -------------------------------------------------------------------------- */

export class Categories {
  @ApiProperty({
    example: 'uuid-category-id',
    description: 'Identifiant de la catégorie',
  })
  id!: string;
  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de catégorie avec traductions',
  })
  categoryDisplayName!: LocalizedTextDto;
}

/* -------------------------------------------------------------------------- */
/*                         Product Base DTO                               */
/* -------------------------------------------------------------------------- */
// product-base.dto.ts
export class ProductBaseDto {
  @ApiProperty({ example: 'uuid' })
  id!: string;

  @ApiProperty({ example: 29.99 })
  price!: number;

  @ApiProperty({ example: 100 })
  stock!: number;

  @ApiProperty({ example: 'IN_STOCK' })
  stockStatus!: string;

  @ApiProperty({ enum: SaleUnit, example: SaleUnit.PIECE, description: 'Unit of sale: PIECE or BOX' })
  saleUnit!: SaleUnit;

  @ApiProperty({ example: true })
  isActive!: boolean;

  @ApiPropertyOptional({ nullable: true, type: Number })
  maxQuantityPerOrder!: number | null;

  @ApiProperty({ type: Number })
  lowStockThreshold!: number;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;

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
  images!: { cloudinaryId: string; url: string; order: number }[];

  @ApiProperty({ type: [Categories] })
  categories!: Categories[];
}
