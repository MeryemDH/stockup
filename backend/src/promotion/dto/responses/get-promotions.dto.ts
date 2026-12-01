/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { CreatePromotionResponseDto } from './create-promotion.dto';

/* -------------------------------------------------------------------------- */
/*                     Get All Promotions Response DTO                        */
/* -------------------------------------------------------------------------- */

export class GetPromotionsResponseDto extends PaginatedResponseDto<CreatePromotionResponseDto> {
  @ApiProperty({ type: [CreatePromotionResponseDto] })
  declare nodes: CreatePromotionResponseDto[];
}
