/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Controller, Get, Param, Query } from '@nestjs/common';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import type { SafeUser } from 'src/features/auth/types';
import { LanguageCode, Role } from 'src/utils/enums';
import { RECOMMENDATION_ROUTE } from './constants/recommendation.routes';
import { GetRecommendationsQueryDto } from './dto/requests/get-recommendations-query.dto';
import { GetRecommendationsResponseDto } from './dto/responses/get-recommendations.dto';
import { RecommendationService } from './recommendation.service';
import { GetRecommendationSectionsResponseDto } from './dto/responses/get-recommendation-sections.dto';

/* -------------------------------------------------------------------------- */
/*                         Recommendation Controller                          */
/* -------------------------------------------------------------------------- */

@Controller(RECOMMENDATION_ROUTE.BASE)
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  /* -------------------------------------------------------------------------- */
  /*                     Get recommendations for current user                    */
  /* -------------------------------------------------------------------------- */

  @Get(RECOMMENDATION_ROUTE.FIND_MY.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(RECOMMENDATION_ROUTE.FIND_MY.responseMessage)
  @SwaggerResponse({
    ...RECOMMENDATION_ROUTE.FIND_MY,
    type: GetRecommendationsResponseDto,
  })
  findMyRecommendations(
    @Query() query: GetRecommendationsQueryDto,
    @CurrentUser() user: SafeUser,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    return this.recommendationService.findMyRecommendations(
      user.id,
      query,
      lang,
    );
  }

  /* -------------------------------------------------------------------------- */
  /*                 Get recommendation sections for current user                */
  /* -------------------------------------------------------------------------- */

  @Get(RECOMMENDATION_ROUTE.FIND_MY_SECTIONS.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(RECOMMENDATION_ROUTE.FIND_MY_SECTIONS.responseMessage)
  @SwaggerResponse({
    ...RECOMMENDATION_ROUTE.FIND_MY_SECTIONS,
    type: GetRecommendationSectionsResponseDto,
  })
  findMyRecommendationSections(
    @Query() query: GetRecommendationsQueryDto,
    @CurrentUser() user: SafeUser,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetRecommendationSectionsResponseDto> {
    return this.recommendationService.findMyRecommendationSections(
      user.id,
      query,
      lang,
    );
  }

  /* -------------------------------------------------------------------------- */
  /*                    Get recommendations based on a product                   */
  /* -------------------------------------------------------------------------- */

  @Get(RECOMMENDATION_ROUTE.FIND_BY_PRODUCT.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(RECOMMENDATION_ROUTE.FIND_BY_PRODUCT.responseMessage)
  @SwaggerResponse({
    ...RECOMMENDATION_ROUTE.FIND_BY_PRODUCT,
    type: GetRecommendationsResponseDto,
  })
  findProductRecommendations(
    @Param('productId') productId: string,
    @Query() query: GetRecommendationsQueryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    return this.recommendationService.findProductRecommendations(
      productId,
      query,
      lang,
    );
  }

  /* -------------------------------------------------------------------------- */
  /*                    Get dashboard recommendations for admin                  */
  /* -------------------------------------------------------------------------- */

  @Get(RECOMMENDATION_ROUTE.DASHBOARD.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(RECOMMENDATION_ROUTE.DASHBOARD.responseMessage)
  @SwaggerResponse({
    ...RECOMMENDATION_ROUTE.DASHBOARD,
    type: GetRecommendationsResponseDto,
  })
  findDashboardRecommendations(
    @Query() query: GetRecommendationsQueryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    return this.recommendationService.findDashboardRecommendations(query, lang);
  }
}
