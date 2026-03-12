/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { StockStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                          Create Product Response DTO                       */
/* -------------------------------------------------------------------------- */

export class CategorySummaryDto {
  @ApiProperty({ example: 'clxyz1234' })
  id: string;

  @ApiProperty({ example: 'Electronics' })
  name: string;
}

export class AuditUserDto {
  @ApiProperty({ example: 'clxyz9999' })
  id: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  email: string;
}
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
    example: 'clxyz7777',
    description: 'ID of the user who deleted the product (if applicable)',
  })
  deletedById: string;

  @ApiProperty({
    type: [CategorySummaryDto],
    description: 'Associated categories',
  })
  categories: CategorySummaryDto[];
}
