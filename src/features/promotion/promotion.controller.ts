/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type { SafeUser } from 'src/features/auth/types';
import { CreatePromotionBodyDto } from './dto/requests/create-promotion.dto';
import { PromotionQueryDto } from './dto/requests/get-promotions.dto';
import { GetPromotionsResponseDto } from './dto/responses/get-promotions.dto';
import { PROMOTION_ROUTE } from './constants/promotion.routes';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { CreatePromotionResponseDto } from './dto/responses/create-promotion.dto';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { GetMobilePromotionsResponseDto } from './dto/responses/get-promotions-mobile.dto';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-querry.dto';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { UpdatePromotionBodyDto } from './dto/requests/update-promotion.dto';
import { DeletePromotionsBodyDto } from './dto/requests/delete-promotion.dto';

@Controller('promotion')
export class PromotionController {
  constructor(private readonly promotionService: PromotionService) {}

  /****************************************create***************************************/
  @Post(PROMOTION_ROUTE.CREATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PROMOTION_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...PROMOTION_ROUTE.CREATE,
    type: CreatePromotionResponseDto,
  })
  create(
    @Body() dto: CreatePromotionBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreatePromotionResponseDto> {
    return this.promotionService.create(dto, user.id);
  }

  /****************************************findAll***************************************/
  @Get(PROMOTION_ROUTE.FIND_ALL.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PROMOTION_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...PROMOTION_ROUTE.FIND_ALL,
    type: GetPromotionsResponseDto,
  })
  findAll(
    @Query() query: PromotionQueryDto,
  ): Promise<GetPromotionsResponseDto> {
    return this.promotionService.findAll(query);
  }
  /****************************************findMobile***************************************/
  @Get(PROMOTION_ROUTE.FIND_MOBILE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PROMOTION_ROUTE.FIND_MOBILE.responseMessage)
  @SwaggerResponse({
    ...PROMOTION_ROUTE.FIND_MOBILE,
    type: GetMobilePromotionsResponseDto,
  })
  findAllMobile(
    @Query() query: GetMobileQueryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobilePromotionsResponseDto> {
    return this.promotionService.findAllMobile(query, lang);
  }
  /****************************************Update***************************************/
  @Patch(PROMOTION_ROUTE.UPDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PROMOTION_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...PROMOTION_ROUTE.UPDATE,
    type: CreatePromotionResponseDto,
  })
  update(
    @Param('promotionId') promotionId: string,
    @Body() dto: UpdatePromotionBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreatePromotionResponseDto> {
    return this.promotionService.update(promotionId, dto, user.id);
  }

  /****************************************Delete***************************************/
  @Delete(PROMOTION_ROUTE.DELETE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PROMOTION_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...PROMOTION_ROUTE.DELETE,
    type: Object,
  })
  delete(
    @Body() dto: DeletePromotionsBodyDto,
  ): Promise<{ deletedCount: number }> {
    return this.promotionService.delete(dto);
  }
}
