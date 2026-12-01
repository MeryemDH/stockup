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
import { Roles } from 'src/common/decorators/roles.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type { SafeUser } from 'src/features/auth/types';
import { CreateDiscountBodyDto } from './dto/requests/create-discount.dto';
import { DiscountQueryDto } from './dto/requests/get-discount.dto';
import { GetDiscountsResponseDto } from './dto/responses/get-discount.dto';
import { Discount_ROUTE } from './constants/discount.routes';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { CreateDiscountResponseDto } from './dto/responses/create-discount.dto';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { GetMobileDiscountsResponseDto } from './dto/responses/get-discount-mobile.dto';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { UpdateDiscountBodyDto } from './dto/requests/update-discount.dto';
import { DeleteDiscountsBodyDto } from './dto/requests/delete-discount.dto';
import { DiscountsService } from './discounts.service';
import { DiscountsStatsResponseDto } from './dto/responses/get-discounts-stats.dto';

@Controller(Discount_ROUTE.BASE)
export class DiscountsController {
  constructor(private readonly discountsService: DiscountsService) {}

  /****************************************create***************************************/
  @Post(Discount_ROUTE.CREATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(Discount_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...Discount_ROUTE.CREATE,
    type: CreateDiscountResponseDto,
  })
  create(
    @Body() dto: CreateDiscountBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreateDiscountResponseDto> {
    return this.discountsService.create(dto, user.id);
  }

  /****************************************findAll***************************************/
  @Get(Discount_ROUTE.FIND_ALL.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(Discount_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...Discount_ROUTE.FIND_ALL,
    type: GetDiscountsResponseDto,
  })
  findAll(@Query() query: DiscountQueryDto): Promise<GetDiscountsResponseDto> {
    return this.discountsService.findAll(query);
  }
  /****************************************findMobile***************************************/
  @Get(Discount_ROUTE.FIND_MOBILE.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(Discount_ROUTE.FIND_MOBILE.responseMessage)
  @SwaggerResponse({
    ...Discount_ROUTE.FIND_MOBILE,
    type: GetMobileDiscountsResponseDto,
  })
  findAllMobile(
    @Query() query: GetMobileQueryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobileDiscountsResponseDto> {
    return this.discountsService.findAllMobile(query, lang);
  }
  /****************************************Update***************************************/
  @Patch(Discount_ROUTE.UPDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(Discount_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...Discount_ROUTE.UPDATE,
    type: CreateDiscountResponseDto,
  })
  update(
    @Param('discountId') DiscountId: string,
    @Body() dto: UpdateDiscountBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreateDiscountResponseDto> {
    return this.discountsService.update(DiscountId, dto, user.id);
  }

  /****************************************Delete***************************************/
  @Delete(Discount_ROUTE.DELETE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(Discount_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...Discount_ROUTE.DELETE,
    type: Object,
  })
  delete(
    @Body() dto: DeleteDiscountsBodyDto,
  ): Promise<{ deletedCount: number }> {
    return this.discountsService.delete(dto);
  }

  /****************************************getStats (dashboard)***************************************/
  @Get(Discount_ROUTE.STATS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(Discount_ROUTE.STATS.responseMessage)
  @SwaggerResponse({ ...Discount_ROUTE.STATS, type: DiscountsStatsResponseDto })
  getStats(): Promise<DiscountsStatsResponseDto> {
    return this.discountsService.getStats();
  }
}
