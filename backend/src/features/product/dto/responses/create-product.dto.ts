/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, OmitType, PickType } from '@nestjs/swagger';
import { CreateCategoryResponseDto } from 'src/features/category/dto/responses/create-category.dto';
import { CreateProductBodyDto } from '../requests/create-product.dto';

/* -------------------------------------------------------------------------- */
/*                          Create Product Response DTO                       */
/* -------------------------------------------------------------------------- */

class CategoryDto extends PickType(CreateCategoryResponseDto, ['id', 'name']) {}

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

  @ApiProperty({ example: '2026-03-10T00:00:00.000Z', nullable: true })
  deletedAt: Date;

  @ApiProperty({
    example: 'clxyz9999',
    description: 'ID of the user who deleted the product',
    nullable: true,
  })
  deletedById: string;

  @ApiProperty({
    type: [CategoryDto],
    description: 'Associated categories',
  })
  categories: CategoryDto[];
}
