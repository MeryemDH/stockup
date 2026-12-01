/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { SuggestedProductsService } from './suggested-products.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { SUGGESTED_PRODUCT_ROUTE } from './constants/suggested-product.routes';
import type { MobileUser } from '../auth/types';
import { CreateSuggestedProductDto } from './dto/requests/create-suggested-product.dto';
import { GetSuggestedProductsDashboardQueryDto } from './dto/requests/get-suggested-products.dto';
import { UpdateSuggestedProductStatusDto } from './dto/requests/update-suggested-product-status.dto';
import { CreateSuggestedProductResponseDto } from './dto/responses/create-suggested-product.dto';
import { GetSuggestedProductsDashboardResponseDto } from './dto/responses/get-suggested-products.dto';
import { UpdateSuggestedProductStatusResponseDto } from './dto/responses/update-suggested-product-status.dto';

/* -------------------------------------------------------------------------- */
/*                        SuggestedProducts Controller                        */
/* -------------------------------------------------------------------------- */
@Controller(SUGGESTED_PRODUCT_ROUTE.BASE)
export class SuggestedProductsController {
  constructor(
    private readonly suggestedProductsService: SuggestedProductsService,
  ) {}

  /***************************createSuggestion (mobile)*************************** */
  @Post(SUGGESTED_PRODUCT_ROUTE.CREATE.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(SUGGESTED_PRODUCT_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...SUGGESTED_PRODUCT_ROUTE.CREATE,
    type: CreateSuggestedProductResponseDto,
  })
  createSuggestion(
    @CurrentUser() user: MobileUser,
    @Body() dto: CreateSuggestedProductDto,
  ): Promise<CreateSuggestedProductResponseDto> {
    return this.suggestedProductsService.createSuggestion(user.id, dto);
  }

  /***************************findAll (dashboard)*************************** */
  @Get(SUGGESTED_PRODUCT_ROUTE.DASHBOARD_FIND_ALL.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(SUGGESTED_PRODUCT_ROUTE.DASHBOARD_FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...SUGGESTED_PRODUCT_ROUTE.DASHBOARD_FIND_ALL,
    type: GetSuggestedProductsDashboardResponseDto,
  })
  findAll(
    @Query() query: GetSuggestedProductsDashboardQueryDto,
  ): Promise<GetSuggestedProductsDashboardResponseDto> {
    return this.suggestedProductsService.findAll(query);
  }

  /***************************updateStatus (dashboard)*************************** */
  @Patch(SUGGESTED_PRODUCT_ROUTE.DASHBOARD_UPDATE_STATUS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(
    SUGGESTED_PRODUCT_ROUTE.DASHBOARD_UPDATE_STATUS.responseMessage,
  )
  @SwaggerResponse({
    ...SUGGESTED_PRODUCT_ROUTE.DASHBOARD_UPDATE_STATUS,
    type: UpdateSuggestedProductStatusResponseDto,
  })
  updateStatus(
    @Param('suggestionId') suggestionId: string,
    @Body() dto: UpdateSuggestedProductStatusDto,
  ): Promise<UpdateSuggestedProductStatusResponseDto> {
    return this.suggestedProductsService.updateStatus(suggestionId, dto);
  }
}
