/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  MessageEvent,
  Param,
  Patch,
  Post,
  Query,
  Sse,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { Observable } from 'rxjs';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import type { SafeUser } from 'src/features/auth/types';
import { DeleteNotificationsDto } from './dto/requests/delete-notifications.dto';
import { GetNotificationsQueryDto } from './dto/requests/get-notifications.dto';
import { RegisterDeviceTokenDto } from './dto/requests/register-device-token.dto';
import { UpdateDeviceTokenLanguageDto } from './dto/requests/update-device-token-language.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { NotificationsService } from './notifications.service';
import { SseProvider } from './providers/sse.provider';
import { NOTIFICATION_ROUTE } from './constants/notification.routes';
import { GetNotificationsResponseDto } from './dto/responses/get-notifications-response.dto';
import { UnreadCountDto } from './dto/responses/notification.dto';

/* -------------------------------------------------------------------------- */
/*                         Notifications Controller                           */
/* -------------------------------------------------------------------------- */

@Controller(NOTIFICATION_ROUTE.BASE)
export class NotificationsController {
  constructor(
    private readonly notificationsService: NotificationsService,
    private readonly sseProvider: SseProvider,
  ) {}

  /* *******************************registerToken************************** */
  @Post(NOTIFICATION_ROUTE.REGISTER_TOKEN.path)
  @Roles(Role.CUSTOMER)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ResponseMessage(NOTIFICATION_ROUTE.REGISTER_TOKEN.responseMessage)
  registerToken(
    @CurrentUser() user: SafeUser,
    @Body() dto: RegisterDeviceTokenDto,
  ): Promise<void> {
    return this.notificationsService.registerDeviceToken(user.id, dto);
  }

  /* *******************************unregister FCM token (logout)**************************** */
  @Delete(NOTIFICATION_ROUTE.REMOVE_TOKEN.path)
  @Roles(Role.CUSTOMER)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ResponseMessage(NOTIFICATION_ROUTE.REMOVE_TOKEN.responseMessage)
  removeToken(
    @CurrentUser() user: SafeUser,
    @Query('token') token: string,
  ): Promise<void> {
    return this.notificationsService.removeDeviceToken(user.id, token);
  }

  /* *******************************update token language**************************** */
  @Patch(NOTIFICATION_ROUTE.UPDATE_TOKEN_LANGUAGE.path)
  @Roles(Role.CUSTOMER)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ResponseMessage(NOTIFICATION_ROUTE.UPDATE_TOKEN_LANGUAGE.responseMessage)
  updateTokenLanguage(
    @CurrentUser() user: SafeUser,
    @Param('token') token: string,
    @Body() dto: UpdateDeviceTokenLanguageDto,
  ): Promise<void> {
    return this.notificationsService.updateDeviceTokenLanguage(
      user.id,
      token,
      dto.language,
    );
  }

  /* **********************************getNotifications************************ */
  @Get(NOTIFICATION_ROUTE.GET_ALL.path)
  @Roles(Role.CUSTOMER, Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(NOTIFICATION_ROUTE.GET_ALL.responseMessage)
  @SwaggerResponse({
    ...NOTIFICATION_ROUTE.GET_ALL,
    type: GetNotificationsResponseDto,
  })
  getNotifications(
    @CurrentUser() user: SafeUser,
    @Query() query: GetNotificationsQueryDto,
  ): Promise<GetNotificationsResponseDto> {
    return this.notificationsService.getNotifications(user.id, query);
  }

  /* *********************************unread count************************* */

  @Get(NOTIFICATION_ROUTE.UNREAD_COUNT.path)
  @Roles(Role.CUSTOMER, Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(NOTIFICATION_ROUTE.UNREAD_COUNT.responseMessage)
  @SwaggerResponse({
    ...NOTIFICATION_ROUTE.UNREAD_COUNT,
    type: UnreadCountDto,
  })
  async getUnreadCount(@CurrentUser() user: SafeUser): Promise<UnreadCountDto> {
    const count = await this.notificationsService.getUnreadCount(user.id);
    return { count };
  }

  /* ******************************markAsRead********************************* */

  @Patch(NOTIFICATION_ROUTE.MARK_READ.path)
  @Roles(Role.CUSTOMER, Role.ADMIN, Role.SUPPORT)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ResponseMessage(NOTIFICATION_ROUTE.MARK_READ.responseMessage)
  markAsRead(
    @CurrentUser() user: SafeUser,
    @Param('id') notificationId: string,
  ): Promise<void> {
    return this.notificationsService.markAsRead(user.id, notificationId);
  }

  /* ******************************markAllAsRead********************************* */
  @Patch(NOTIFICATION_ROUTE.MARK_ALL_READ.path)
  @Roles(Role.CUSTOMER, Role.ADMIN, Role.SUPPORT)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ResponseMessage(NOTIFICATION_ROUTE.MARK_ALL_READ.responseMessage)
  markAllAsRead(@CurrentUser() user: SafeUser): Promise<void> {
    return this.notificationsService.markAllAsRead(user.id);
  }

  /* ******************************deleteNotifications********************************* */
  @Delete(NOTIFICATION_ROUTE.DELETE.path)
  @Roles(Role.CUSTOMER, Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(NOTIFICATION_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({ ...NOTIFICATION_ROUTE.DELETE, type: DeleteResponseDto })
  deleteNotifications(
    @CurrentUser() user: SafeUser,
    @Body() dto: DeleteNotificationsDto,
  ): Promise<DeleteResponseDto> {
    return this.notificationsService.deleteNotifications(user.id, dto);
  }

  /********** Admin & Support only: SSE real-time stream **********************/
  @Sse(NOTIFICATION_ROUTE.STREAM.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  stream(@CurrentUser() user: SafeUser): Observable<MessageEvent> {
    return this.sseProvider.connect(user.id);
  }
}
