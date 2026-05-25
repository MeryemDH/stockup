/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { VALIDATION_MESSAGES } from 'src/utils/constants';
import { SaleUnit, StockStatus } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                              Create Product DTO                            */
/* -------------------------------------------------------------------------- */

export class ProductImageDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  cloudinaryId!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  url!: string;

  @ApiProperty()
  @IsNumber()
  order!: number;
}

export class CreateProductBodyDto {
  @ApiProperty({})
  @IsString({ message: VALIDATION_MESSAGES.product.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.name.required })
  displayNameInFr!: string;

  @ApiProperty({})
  @IsString({ message: VALIDATION_MESSAGES.product.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.name.required })
  @MaxLength(100, { message: VALIDATION_MESSAGES.product.name.max })
  displayNameInAr!: string;

  @ApiProperty({})
  @IsString({ message: VALIDATION_MESSAGES.product.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.name.required })
  @MaxLength(100, { message: VALIDATION_MESSAGES.product.name.max })
  displayNameInEn!: string;

  @ApiPropertyOptional({})
  @IsString({ message: VALIDATION_MESSAGES.product.description.string })
  @IsOptional()
  @MaxLength(255, { message: VALIDATION_MESSAGES.product.description.max })
  descriptionInFr?: string;

  @ApiPropertyOptional({})
  @IsString({ message: VALIDATION_MESSAGES.product.description.string })
  @IsOptional()
  @MaxLength(255, { message: VALIDATION_MESSAGES.product.description.max })
  descriptionInAr?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.product.description.string })
  @MaxLength(255, { message: VALIDATION_MESSAGES.product.description.max })
  descriptionInEn?: string;

  @ApiProperty({
    description: 'Product price (must be >= 0)',
    example: 1199.99,
    minimum: 0,
  })
  @IsNumber({}, { message: VALIDATION_MESSAGES.product.price.number })
  @Min(0, { message: VALIDATION_MESSAGES.product.price.min })
  @Type(() => Number)
  price!: number;

  @ApiProperty({
    description: 'Available stock quantity (must be >= 0)',
    example: 50,
    minimum: 0,
  })
  @IsNumber({}, { message: VALIDATION_MESSAGES.product.stock.number })
  @Min(0, { message: VALIDATION_MESSAGES.product.stock.min })
  @Type(() => Number)
  stock!: number;

  @ApiProperty({
    description: 'Stock status of the product',
    example: StockStatus.IN_STOCK,
    enum: StockStatus,
  })
  @IsEnum(StockStatus)
  stockStatus!: StockStatus;

  @ApiPropertyOptional({
    description: 'Whether the product is sold per piece or per box',
    example: SaleUnit.PIECE,
    enum: SaleUnit,
    default: SaleUnit.PIECE,
  })
  @IsOptional()
  @IsEnum(SaleUnit)
  saleUnit?: SaleUnit;

  @ApiProperty({
    description:
      'Threshold to consider the product as low stock (must be >= 0)',
    example: 10,
    minimum: 0,
  })
  @IsInt()
  @Min(1)
  lowStockThreshold?: number;

  @ApiPropertyOptional({
    description: 'Quantité maximale autorisée par commande (must be >= 0)',
    example: 5,
    minimum: 0,
  })
  @IsOptional()
  @IsNumber(
    {},
    { message: VALIDATION_MESSAGES.product.maxQuantityPerOrder.number },
  )
  @Min(0, { message: VALIDATION_MESSAGES.product.maxQuantityPerOrder.min })
  @Type(() => Number)
  maxQuantityPerOrder?: number | null;

  @ApiProperty({
    description: 'Whether the product is active and visible',
    example: true,
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.product.isActive.boolean })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.isActive.required })
  isActive!: boolean;

  @ApiProperty({
    description:
      'List of category IDs to associate with the product (at least one required)',
    example: ['cmmlvw4ku0002wgv1ymbgds61'],
    type: [String],
    minItems: 1,
  })
  @IsArray({ message: VALIDATION_MESSAGES.category.categoryIds.array })
  @ArrayMinSize(1, {
    message: VALIDATION_MESSAGES.category.categoryIds.minSize,
  })
  @IsString({
    each: true,
    message: VALIDATION_MESSAGES.category.categoryIds.string,
  })
  categoryIds!: string[];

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
  @IsArray({ message: VALIDATION_MESSAGES.product.images.array })
  @ArrayMinSize(1, { message: VALIDATION_MESSAGES.product.images.minSize })
  @ArrayMaxSize(5, { message: VALIDATION_MESSAGES.product.images.maxSize })
  @ValidateNested({ each: true })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.images.required })
  @Type(() => ProductImageDto)
  images!: ProductImageDto[];
}
