/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';
import { RecommendationItemDto } from './get-recommendation.dto';

/* -------------------------------------------------------------------------- */
/*                       Get Recommendations Response DTO                      */
/* -------------------------------------------------------------------------- */

export class GetRecommendationsResponseDto {
  @ApiProperty({ type: PageInfoDto })
  pageInfo: PageInfoDto;

  @ApiProperty({ type: [RecommendationItemDto] })
  nodes: RecommendationItemDto[];
}

export { RecommendationItemDto };