/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  Controller,
  Post,
  Body,
  Param,
  Patch,
  Get,
  Query,
  Delete,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import { AddToCartDto } from './dto/requests/add-to-cart.dto';
import { AddToCartResponseDto } from './dto/responses/add-to-cart.dto';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { CART_ROUTE } from './constants/cart.routes';
import type { MobileUser } from '../auth/types';
import { UpdateCartItemDto } from './dto/requests/update-cart-item.dto';
import { GetMobileCartResponseDto } from './dto/responses/get-cart.dto';
import { GetCartQueryDto } from './dto/requests/get-cart.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { deleteCartItemsBodyDto } from './dto/requests/delete-cart-items.dto';

/* -------------------------------------------------------------------------- */
/*                               Cart Controller                              */
/* -------------------------------------------------------------------------- */
@Controller(CART_ROUTE.BASE)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  /*********************************addToCart*********************************** */
  @Post(CART_ROUTE.CREATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT, Role.CUSTOMER)
  @ResponseMessage(CART_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CART_ROUTE.CREATE,
    type: AddToCartResponseDto,
  })
  addItemToCart(
    @CurrentUser() user: MobileUser,
    @Body() dto: AddToCartDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<AddToCartResponseDto> {
    return this.cartService.addItem(user.id, dto, lang);
  }
  /*********************************updateCart*********************************** */
  @Patch(CART_ROUTE.UPDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT, Role.CUSTOMER)
  @ResponseMessage(CART_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CART_ROUTE.UPDATE,
    type: AddToCartResponseDto,
  })
  updateItemInCart(
    @CurrentUser() user: MobileUser,
    @Param('cartItemId') cartItemId: string,
    @Body() dto: UpdateCartItemDto,
  ): Promise<AddToCartResponseDto> {
    return this.cartService.updateItem(user.id, cartItemId, dto);
  }
  /*********************************findAllMobile*********************************** */

  @Get(CART_ROUTE.FIND_ALL.path)
  @Roles(Role.ADMIN, Role.SUPPORT, Role.CUSTOMER)
  @ResponseMessage(CART_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CART_ROUTE.FIND_ALL,
    type: GetMobileCartResponseDto,
  })
  getCart(
    @CurrentUser() user: MobileUser,
    @Query() query: GetCartQueryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobileCartResponseDto> {
    return this.cartService.getCart(user.id, query, lang);
  }

  /*********************************deleteCartItems*********************************** */
  @Delete(CART_ROUTE.DELETE_ITEMS.path)
  @Roles(Role.ADMIN, Role.SUPPORT, Role.CUSTOMER)
  @ResponseMessage(CART_ROUTE.DELETE_ITEMS.responseMessage)
  @SwaggerResponse({
    ...CART_ROUTE.DELETE_ITEMS,
    type: DeleteResponseDto,
  })
  delete(
    @CurrentUser() user: MobileUser,
    @Body() dto: deleteCartItemsBodyDto,
  ): Promise<DeleteResponseDto> {
    return this.cartService.delete(user.id, dto);
  }
}
