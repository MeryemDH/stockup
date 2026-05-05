/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller, Post, Patch, Body, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import { ORDER_ROUTE } from './constants/order.routes';
import type { MobileUser } from '../auth/types';
import { CreateOrderDto } from './dto/requests/create-order.dto';
import { UpdateOrderStatusDto } from './dto/requests/update-order-status.dto';
import { CreateOrderResponseDto } from './dto/responses/create-order.dto';
import { UpdateOrderStatusResponseDto } from './dto/responses/update-order-status.dto';

/* -------------------------------------------------------------------------- */
/*                             Orders Controller                              */
/* -------------------------------------------------------------------------- */
@Controller(ORDER_ROUTE.BASE)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  /*********************************createOrder*********************************** */
  @Post(ORDER_ROUTE.CREATE.path)
  @Roles(Role.CUSTOMER, Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(ORDER_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...ORDER_ROUTE.CREATE,
    type: CreateOrderResponseDto,
  })
  createOrder(
    @CurrentUser() user: MobileUser,
    @Body() dto: CreateOrderDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<CreateOrderResponseDto> {
    return this.ordersService.createOrder(user.id, dto, lang);
  }

  /*********************************updateOrderStatus*********************************** */
  @Patch(ORDER_ROUTE.UPDATE_STATUS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(ORDER_ROUTE.UPDATE_STATUS.responseMessage)
  @SwaggerResponse({ ...ORDER_ROUTE.UPDATE_STATUS, type: UpdateOrderStatusResponseDto })
  updateOrderStatus(
    @Param('orderId') orderId: string,
    @Body() dto: UpdateOrderStatusDto,
  ): Promise<UpdateOrderStatusResponseDto> {
    return this.ordersService.updateOrderStatus(orderId, dto);
  }
}
