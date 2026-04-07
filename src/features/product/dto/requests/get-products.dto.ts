/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsEnum, IsOptional, IsString, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';
import { StockStatus } from 'src/utils/enums';
import { VALIDATION_MESSAGES } from 'src/utils/constants';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Get All Products Query DTO                       */
/* -------------------------------------------------------------------------- */

export class GetProductsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: StockStatus, required: false })
  @IsOptional()
  @IsEnum(StockStatus, { message: VALIDATION_MESSAGES.stockStatus.invalid })
  stockStatus?: StockStatus;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.field.string })
  category?: string;

  @ApiPropertyOptional({
    required: false,
    description: 'Filter by product name (any language)',
  })
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.field.string })
  name?: string;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.product.isActive.boolean })
  isActive?: boolean;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @IsString()
  search?: string;
}
