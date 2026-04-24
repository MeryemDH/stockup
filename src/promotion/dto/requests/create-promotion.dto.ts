/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import {
  IsString,
  IsEnum,
  IsNumber,
  IsDateString,
  IsArray,
  IsOptional,
  Min,
} from 'class-validator';
import { DiscountType } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Create Promotion Body DTO                        */
/* -------------------------------------------------------------------------- */
export class CreatePromotionBodyDto {
  @ApiProperty({ example: 'Summer Sale', description: 'Name of the promotion' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'PERCENTAGE', description: 'Type of discount' })
  @IsEnum(DiscountType)
  discountType: DiscountType;

  @ApiProperty({ example: 20, description: 'Value of the discount' })
  @IsNumber()
  @Min(0)
  discountValue: number;

  @ApiProperty({
    example: '2023-06-01T00:00:00.000Z',
    description: 'Start date of the promotion',
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({
    example: '2023-06-30T23:59:59.000Z',
    description: 'End date of the promotion',
  })
  @IsDateString()
  endDate: string;

  @ApiProperty({
    example: ['product-1', 'product-2'],
    description: 'List of product IDs associated with the promotion',
  })
  @IsArray()
  @IsOptional()
  productIds?: string[];
}
