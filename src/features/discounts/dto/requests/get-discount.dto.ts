/************************************************************************** */
/*                                Dependencies                              */
/* **************************************************************************/

import { IsEnum, IsOptional, IsString } from 'class-validator';
import { DiscountType, DiscountStatus } from 'src/utils/enums';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Get All Discounts Query DTO                     */
/* -------------------------------------------------------------------------- */

export class DiscountQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: DiscountStatus, required: false })
  @IsOptional()
  @IsEnum(DiscountStatus)
  status?: DiscountStatus;

  @ApiPropertyOptional({ enum: DiscountType, required: false })
  @IsOptional()
  @IsEnum(DiscountType)
  discountType?: DiscountType;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @IsString()
  search?: string;
}
