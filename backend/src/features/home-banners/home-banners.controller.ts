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
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import type { SafeUser } from 'src/features/auth/types';
import { Role } from 'src/utils/enums';
import { HOME_BANNERS_ROUTE } from './constants/home-banners.routes';
import { CreateHomeBannerDto } from './dto/requests/create-home-banner.dto';
import { DeleteHomeBannersDto } from './dto/requests/delete-home-banners.dto';
import { GetHomeBannersDto } from './dto/requests/get-home-banners.dto';
import { UpdateHomeBannerDto } from './dto/requests/update-home-banner.dto';
import { ValidateHomeBannerDto } from './dto/requests/validate-home-banner.dto';
import { GetHomeBannersResponseDto } from './dto/responses/get-home-banners.dto';
import { GetMobileHomeBannersResponseDto } from './dto/responses/get-mobile-home-banners.dto';
import { HomeBannerDto } from './dto/responses/home-banner.dto';
import { ValidateHomeBannerResponseDto } from './dto/responses/validate-home-banner.dto';
import { HomeBannersService } from './home-banners.service';

@Controller(HOME_BANNERS_ROUTE.BASE)
export class HomeBannersController {
  constructor(private readonly service: HomeBannersService) {}

  @Post(HOME_BANNERS_ROUTE.CREATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(HOME_BANNERS_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({ ...HOME_BANNERS_ROUTE.CREATE, type: HomeBannerDto })
  create(
    @Body() dto: CreateHomeBannerDto,
    @CurrentUser() user: SafeUser,
  ): Promise<HomeBannerDto> {
    return this.service.create(dto, user.id);
  }

  @Get(HOME_BANNERS_ROUTE.FIND_ALL.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(HOME_BANNERS_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...HOME_BANNERS_ROUTE.FIND_ALL,
    type: GetHomeBannersResponseDto,
  })
  findAll(
    @Query() query: GetHomeBannersDto,
  ): Promise<GetHomeBannersResponseDto> {
    return this.service.findAll(query);
  }

  @Get(HOME_BANNERS_ROUTE.FIND_MOBILE.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(HOME_BANNERS_ROUTE.FIND_MOBILE.responseMessage)
  @SwaggerResponse({
    ...HOME_BANNERS_ROUTE.FIND_MOBILE,
    type: GetMobileHomeBannersResponseDto,
  })
  findMobile(): Promise<GetMobileHomeBannersResponseDto> {
    return this.service.findMobile();
  }

  @Post(HOME_BANNERS_ROUTE.VALIDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(HOME_BANNERS_ROUTE.VALIDATE.responseMessage)
  @SwaggerResponse({
    ...HOME_BANNERS_ROUTE.VALIDATE,
    type: ValidateHomeBannerResponseDto,
  })
  validate(
    @Body() dto: ValidateHomeBannerDto,
  ): Promise<ValidateHomeBannerResponseDto> {
    return this.service.validate(dto);
  }

  @Patch(HOME_BANNERS_ROUTE.UPDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(HOME_BANNERS_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({ ...HOME_BANNERS_ROUTE.UPDATE, type: HomeBannerDto })
  update(
    @Param('bannerId') bannerId: string,
    @Body() dto: UpdateHomeBannerDto,
    @CurrentUser() user: SafeUser,
  ): Promise<HomeBannerDto> {
    return this.service.update(bannerId, dto, user.id);
  }

  @Delete(HOME_BANNERS_ROUTE.DELETE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(HOME_BANNERS_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({ ...HOME_BANNERS_ROUTE.DELETE, type: DeleteResponseDto })
  delete(@Body() dto: DeleteHomeBannersDto): Promise<DeleteResponseDto> {
    return this.service.delete(dto);
  }
}
