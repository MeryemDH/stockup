/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';
import { CreateDiscountResponseDto } from './create-discount.dto';

/* -------------------------------------------------------------------------- */
/*                     Get All Discounts Response DTO                         */
/* -------------------------------------------------------------------------- */

export class GetDiscountsResponseDto {
  @ApiProperty({ type: PageInfoDto })
  pageInfo!: PageInfoDto;

  @ApiProperty({ type: CreateDiscountResponseDto })
  nodes!: CreateDiscountResponseDto[];
}
