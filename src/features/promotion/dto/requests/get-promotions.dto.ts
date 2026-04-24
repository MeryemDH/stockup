/************************************************************************** */
/*                                Dependencies                              */
/* **************************************************************************/

import { IsEnum, IsOptional, IsString } from 'class-validator';
import { DiscountType, PromotionStatus } from 'src/utils/enums';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Get All Promotions Query DTO                     */
/* -------------------------------------------------------------------------- */

export class PromotionQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PromotionStatus, required: false })
  @IsOptional()
  @IsEnum(PromotionStatus)
  status?: PromotionStatus;

  @ApiPropertyOptional({ enum: DiscountType, required: false })
  @IsOptional()
  @IsEnum(DiscountType)
  discountType?: DiscountType;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @IsString()
  search?: string;
}
