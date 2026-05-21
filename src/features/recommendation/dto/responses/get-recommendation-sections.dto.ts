/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { GetRecommendationsResponseDto } from './get-recommendations.dto';

/* -------------------------------------------------------------------------- */
/*                 Get Recommendation Sections Response DTO                   */
/* -------------------------------------------------------------------------- */

export class GetRecommendationSectionsResponseDto {
  @ApiProperty({ type: GetRecommendationsResponseDto })
  userBased!: GetRecommendationsResponseDto;

  @ApiProperty({ type: GetRecommendationsResponseDto })
  frequentlyReordered!: GetRecommendationsResponseDto;
}