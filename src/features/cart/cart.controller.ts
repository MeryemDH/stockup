import { Controller, Post, Body } from '@nestjs/common';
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
import type { SafeUser } from '../auth/types';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(CART_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CART_ROUTE.CREATE,
    type: AddToCartResponseDto,
  })
  addItem(
    @CurrentUser() user: SafeUser,
    @Body() dto: AddToCartDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<AddToCartResponseDto> {
    return this.cartService.addItem(user.id, dto, lang);
  }
}
