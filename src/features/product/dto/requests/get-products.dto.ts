/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsEnum, IsOptional, IsString, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';
import { StockStatus } from 'src/utils/enums';
import { VALIDATION_MESSAGES } from 'src/utils/constants';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Get All Products Query DTO                       */
/* -------------------------------------------------------------------------- */

export class GetProductsQueryDto extends PaginationQueryDto {
  @ApiProperty({ enum: StockStatus, required: false })
  @IsOptional()
  @IsEnum(StockStatus, { message: 'stockStatus must be a valid StockStatus' })
  stockStatus?: StockStatus;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.field.string })
  category?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.product.isActive.boolean })
  isActive?: boolean;
}
