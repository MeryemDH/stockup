/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  Controller,
  Post,
  Patch,
  Get,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import { ORDER_ROUTE } from './constants/order.routes';
import type { MobileUser, SafeUser } from '../auth/types';
import { CreateOrderDto } from './dto/requests/create-order.dto';
import { UpdateOrderStatusDto } from './dto/requests/update-order-status.dto';
import {
  GetMyOrderQueryDto,
  GetMyOrdersQueryDto,
  GetOrdersDashboardQueryDto,
} from './dto/requests/get-orders.dto';
import { CreateOrderResponseDto } from './dto/responses/create-order.dto';
import { UpdateOrderStatusResponseDto } from './dto/responses/update-order-status.dto';
import {
  GetMyOrderResponseDto,
  GetMyOrdersResponseDto,
  GetOrderDashboardResponseDto,
  GetOrdersDashboardResponseDto,
  OrderStatusResponseDto,
} from './dto/responses/get-orders.dto';
import { OrdersStatsResponseDto } from './dto/responses/get-orders-stats.dto';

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
  @SwaggerResponse({
    ...ORDER_ROUTE.UPDATE_STATUS,
    type: UpdateOrderStatusResponseDto,
  })
  updateOrderStatus(
    @CurrentUser() caller: SafeUser,
    @Param('orderId') orderId: string,
    @Body() dto: UpdateOrderStatusDto,
  ): Promise<UpdateOrderStatusResponseDto> {
    return this.ordersService.updateOrderStatus(orderId, dto, caller.id);
  }

  /*********************************findMyOrderStatus (mobile)*********************************** */
  @Get(ORDER_ROUTE.FIND_MY_ORDER_STATUS.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(ORDER_ROUTE.FIND_MY_ORDER_STATUS.responseMessage)
  @SwaggerResponse({
    ...ORDER_ROUTE.FIND_MY_ORDER_STATUS,
    type: OrderStatusResponseDto,
  })
  findMyOrderStatus(
    @CurrentUser() user: MobileUser,
    @Param('orderId') orderId: string,
  ): Promise<OrderStatusResponseDto> {
    return this.ordersService.findMyOrderStatus(user.id, orderId);
  }

  /*********************************findMyOrders (mobile)*********************************** */
  @Get(ORDER_ROUTE.FIND_MY_ORDERS.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(ORDER_ROUTE.FIND_MY_ORDERS.responseMessage)
  @SwaggerResponse({
    ...ORDER_ROUTE.FIND_MY_ORDERS,
    type: GetMyOrdersResponseDto,
  })
  findMyOrders(
    @CurrentUser() user: MobileUser,
    @Query() query: GetMyOrdersQueryDto,
  ): Promise<GetMyOrdersResponseDto> {
    return this.ordersService.findMyOrders(user.id, query);
  }

  /*********************************findMyOrder (mobile)*********************************** */
  @Get(ORDER_ROUTE.FIND_MY_ORDER.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(ORDER_ROUTE.FIND_MY_ORDER.responseMessage)
  @SwaggerResponse({
    ...ORDER_ROUTE.FIND_MY_ORDER,
    type: GetMyOrderResponseDto,
  })
  findMyOrder(
    @CurrentUser() user: MobileUser,
    @Param('orderId') orderId: string,
    @Query() query: GetMyOrderQueryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMyOrderResponseDto> {
    return this.ordersService.findMyOrder(user.id, orderId, query, lang);
  }

  /*********************************findAllOrders (dashboard)*********************************** */
  @Get(ORDER_ROUTE.DASHBOARD_FIND_ALL.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(ORDER_ROUTE.DASHBOARD_FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...ORDER_ROUTE.DASHBOARD_FIND_ALL,
    type: GetOrdersDashboardResponseDto,
  })
  findAllOrders(
    @Query() query: GetOrdersDashboardQueryDto,
  ): Promise<GetOrdersDashboardResponseDto> {
    return this.ordersService.findAllOrders(query);
  }

  /*********************************getStats (dashboard)*********************************** */
  @Get(ORDER_ROUTE.STATS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(ORDER_ROUTE.STATS.responseMessage)
  @SwaggerResponse({ ...ORDER_ROUTE.STATS, type: OrdersStatsResponseDto })
  getStats(): Promise<OrdersStatsResponseDto> {
    return this.ordersService.getStats();
  }

  /*********************************findOneOrder (dashboard)*********************************** */
  @Get(ORDER_ROUTE.DASHBOARD_FIND_ONE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(ORDER_ROUTE.DASHBOARD_FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...ORDER_ROUTE.DASHBOARD_FIND_ONE,
    type: GetOrderDashboardResponseDto,
  })
  findOneOrder(
    @Param('orderId') orderId: string,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetOrderDashboardResponseDto> {
    return this.ordersService.findOneOrder(orderId, lang);
  }
}
