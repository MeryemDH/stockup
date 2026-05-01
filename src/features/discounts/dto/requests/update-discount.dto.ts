/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import {
  IsString,
  IsEnum,
  IsNumber,
  IsDateString,
  IsOptional,
  Min,
  IsBoolean,
  IsArray,
} from 'class-validator';
import { DiscountType } from '@prisma/client';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Update Discount Body DTO                        */
/* -------------------------------------------------------------------------- */
export class UpdateDiscountBodyDto {
  @ApiPropertyOptional({
    example: 'Summer Sale',
    description: 'Name of the Discount',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'PERCENTAGE', enum: DiscountType })
  @IsOptional()
  @IsEnum(DiscountType)
  discountType?: DiscountType;

  @ApiPropertyOptional({ example: 20 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  discountValue?: number;

  @ApiPropertyOptional({ example: '2026-06-01T00:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  startDate?: Date;

  @ApiPropertyOptional({ example: '2026-06-30T23:59:59.000Z' })
  @IsOptional()
  @IsDateString()
  endDate?: Date;

  @ApiPropertyOptional({ example: ['uuid1', 'uuid2'] })
  @IsOptional()
  @IsArray()
  productIds?: string[];

  @ApiPropertyOptional({
    example: true,
    description: 'true = désactiver, false = réactiver',
  })
  @IsOptional()
  @IsBoolean()
  isDisabled?: boolean;
}
