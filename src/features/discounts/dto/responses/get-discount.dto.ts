/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { CreateDiscountResponseDto } from './create-discount.dto';

/* -------------------------------------------------------------------------- */
/*                     Get All Discounts Response DTO                        */
/* -------------------------------------------------------------------------- */

export class GetDiscountsResponseDto extends PaginatedResponseDto<CreateDiscountResponseDto> {
  @ApiProperty({ type: [CreateDiscountResponseDto] })
  declare nodes: CreateDiscountResponseDto[];
}
