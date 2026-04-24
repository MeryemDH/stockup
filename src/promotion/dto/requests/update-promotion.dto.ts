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
} from 'class-validator';
import { DiscountType } from '@prisma/client';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Update Promotion Body DTO                        */
/* -------------------------------------------------------------------------- */
export class UpdatePromotionBodyDto {
  @ApiPropertyOptional({
    example: 'Summer Sale',
    description: 'Name of the promotion',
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
  startDate?: string;

  @ApiPropertyOptional({ example: '2026-06-30T23:59:59.000Z' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  productId?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'true = désactiver, false = réactiver',
  })
  @IsOptional()
  @IsBoolean()
  isDisabled?: boolean;
}
