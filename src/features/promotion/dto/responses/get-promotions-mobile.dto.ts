/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { CreatePromotionResponseDto } from './create-promotion.dto';
/*-------------------------------------------------------------------------- */
/*                            Get Mobile Promotions                            */
/* -------------------------------------------------------------------------- */

export class GetMobilePromotionsResponseDto extends GetMobileResponseDto<CreatePromotionResponseDto> {
  @ApiProperty({ type: [CreatePromotionResponseDto] })
  declare nodes: CreatePromotionResponseDto[];
}
