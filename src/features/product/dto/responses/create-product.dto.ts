<<<<<<< HEAD
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductBaseDto } from './product-base.dto';
=======
/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';

/* -------------------------------------------------------------------------- */
/*                         Product Category DTO                               */
/* -------------------------------------------------------------------------- */

export class Categories {
  @ApiProperty({
    example: 'uuid-category-id',
    description: 'Identifiant de la catégorie',
  })
  id: string;
  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de catégorie avec traductions',
  })
  categoryDisplayName: LocalizedTextDto;
}
>>>>>>> origin/main

export class CreateProductResponseDto extends ProductBaseDto {
  @ApiProperty()
  displayNameId: string;

<<<<<<< HEAD
  @ApiPropertyOptional()
  descriptionId?: string;
=======
export class CreateProductResponseDto {
  @ApiProperty({})
  id: string;

  @ApiProperty({})
  displayNameId: string;

  @ApiPropertyOptional({})
  descriptionId?: string;

  @ApiProperty({})
  price: number;

  @ApiProperty({})
  stock: number;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({})
  stockStatus: string;

  @ApiPropertyOptional({ nullable: true })
  maxQuantityPerOrder?: number | null;

  @ApiProperty({})
  createdAt: Date;

  @ApiProperty({})
  updatedAt: Date;

  @ApiProperty({ type: [Categories] })
  categories: Categories[];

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
>>>>>>> origin/main
}
