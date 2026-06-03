/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import type { SafeUser } from 'src/features/auth/types';
import { Favorite_ROUTE } from './constants/favorite.routes';
import { FavoritesService } from './favorites.service';
import { GetFavoritesQueryDto } from './dto/requests/get-favorites.dto';
import { FavoriteActionResponseDto } from './dto/responses/favorite-action-response.dto';
import { GetFavoriteIdsResponseDto } from './dto/responses/get-favorite-ids-response.dto';
import { GetFavoritesResponseDto } from './dto/responses/get-favorites-response.dto';

/* ************************************************************************ */
/*                                Controller                                */
/* ************************************************************************ */
@Controller(Favorite_ROUTE.BASE)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  /****************************************add***************************************/
  @Post(Favorite_ROUTE.ADD.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(Favorite_ROUTE.ADD.responseMessage)
  @SwaggerResponse({
    ...Favorite_ROUTE.ADD,
    type: FavoriteActionResponseDto,
  })
  add(
    @Param('productId') productId: string,
    @CurrentUser() user: SafeUser,
  ): Promise<FavoriteActionResponseDto> {
    return this.favoritesService.add(productId, user.id);
  }

  /****************************************remove***************************************/
  @Delete(Favorite_ROUTE.REMOVE.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(Favorite_ROUTE.REMOVE.responseMessage)
  @SwaggerResponse({
    ...Favorite_ROUTE.REMOVE,
    type: FavoriteActionResponseDto,
  })
  remove(
    @Param('productId') productId: string,
    @CurrentUser() user: SafeUser,
  ): Promise<FavoriteActionResponseDto> {
    return this.favoritesService.remove(productId, user.id);
  }

  /****************************************findIds***************************************/
  @Get(Favorite_ROUTE.FIND_IDS.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(Favorite_ROUTE.FIND_IDS.responseMessage)
  @SwaggerResponse({
    ...Favorite_ROUTE.FIND_IDS,
    type: GetFavoriteIdsResponseDto,
  })
  findIds(@CurrentUser() user: SafeUser): Promise<GetFavoriteIdsResponseDto> {
    return this.favoritesService.findIds(user.id);
  }

  /****************************************findAllMobile***************************************/
  @Get(Favorite_ROUTE.FIND_ALL_MOBILE.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(Favorite_ROUTE.FIND_ALL_MOBILE.responseMessage)
  @SwaggerResponse({
    ...Favorite_ROUTE.FIND_ALL_MOBILE,
    type: GetFavoritesResponseDto,
  })
  findAllMobile(
    @Query() query: GetFavoritesQueryDto,
    @CurrentUser() user: SafeUser,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetFavoritesResponseDto> {
    return this.favoritesService.findAllMobile(query, user.id, lang);
  }
}
