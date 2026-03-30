/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                              Create Product DTO                            */
/* -------------------------------------------------------------------------- */

export class CreateProductBodyDto {
  @ApiProperty({
    description: 'Product name',
    example: 'iPhone 15 Pro',
  })
  @IsString({ message: VALIDATION_MESSAGES.product.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.name.required })
  name: string;

  @ApiProperty({
    description: 'Product description',
    example: 'Apple smartphone with A17 chip',
  })
  @IsString({ message: VALIDATION_MESSAGES.product.description.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.description.required })
  description: string;

  @ApiProperty({
    description: 'Product price (must be >= 0)',
    example: 1199.99,
    minimum: 0,
  })
  @IsNumber({}, { message: VALIDATION_MESSAGES.product.price.number })
  @Min(0, { message: VALIDATION_MESSAGES.product.price.min })
  @Type(() => Number)
  price: number;

  @ApiProperty({
    description: 'Available stock quantity (must be >= 0)',
    example: 50,
    minimum: 0,
  })
  @IsNumber({}, { message: VALIDATION_MESSAGES.product.stock.number })
  @Min(0, { message: VALIDATION_MESSAGES.product.stock.min })
  @Type(() => Number)
  stock: number;

  @ApiProperty({
    description: 'Whether the product is active and visible',
    example: true,
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.product.isActive.boolean })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.product.isActive.required })
  isActive: boolean;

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
  categoryIds: string[];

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
  images: {
    cloudinaryId: string;
    url: string;
    order: number;
  }[];
}
