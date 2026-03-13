/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, PickType } from '@nestjs/swagger';
import { CreateCategoryResponseDto } from 'src/features/category/dto/responses/create-category.dto';
import { StockStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                          Create Product Response DTO                       */
/* -------------------------------------------------------------------------- */

class CategoryDto extends PickType(CreateCategoryResponseDto, ['id', 'name']) {}

export class CreateProductResponseDto {
  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id: string;

  @ApiProperty({ example: 'Wireless Mouse', description: 'Product name' })
  name: string;

  @ApiProperty({
    example: 'A high-quality wireless mouse',
    description: 'Product description',
  })
  description: string;

  @ApiProperty({ example: 29.99, description: 'Product price' })
  price: number;

  @ApiProperty({ example: 100, description: 'Stock quantity' })
  stock: number;

  @ApiProperty({ example: 'IN_STOCK', description: 'Stock status' })
  stockStatus: StockStatus;

  @ApiProperty({
    example: 'https://example.com/image.jpg',
    description: 'Product image URL',
  })
  imageUrl: string;

  @ApiProperty({ example: true, description: 'Whether the product is active' })
  isActive: boolean;

  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  updatedAt: Date;

  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  deletedAt: Date;

  @ApiProperty({
    example: 'clxyz9999',
    description: 'ID of the user who deleted the product',
  })
  deletedById: string;
  @ApiProperty({
    type: [CategoryDto],
    description: 'Associated categories',
  })
  categories: CategoryDto[];
}
