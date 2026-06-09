/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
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
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { CustomNotificationsService } from './custom-notifications.service';
import { CUSTOM_NOTIFICATIONS_ROUTE } from './constants/custom-notifications.routes';
import { CreateCustomNotificationDto } from './dto/requests/create-custom-notification.dto';
import { UpdateCustomNotificationDto } from './dto/requests/update-custom-notification.dto';
import { GetCustomNotificationsDto } from './dto/requests/get-custom-notifications.dto';
import { CreateCustomNotificationResponseDto } from './dto/responses/create-custom-notification.dto';
import type { SafeUser } from '../auth/types';
import { GetCustomNotificationsResponseDto } from './dto/responses/get-custom-notifications.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { DeleteNotificationsDto } from '../notifications/dto/requests/delete-notifications.dto';
import { UpdateCustomNotificationResponseDto } from './dto/responses/update-custom-notification.dto';
import { CustomNotificationsStatsResponseDto } from './dto/responses/get-custom-notifications-stats.dto';

/* -------------------------------------------------------------------------- */
/*                       Custom Notifications Controller                      */
/* -------------------------------------------------------------------------- */

@Roles(Role.ADMIN)
@Controller(CUSTOM_NOTIFICATIONS_ROUTE.BASE)
export class CustomNotificationsController {
  constructor(private readonly service: CustomNotificationsService) {}

  /*********************create scheduled notification***********************/
  @Post()
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.CREATE,
    type: CreateCustomNotificationResponseDto,
  })
  create(
    @CurrentUser() user: SafeUser,
    @Body() dto: CreateCustomNotificationDto,
  ): Promise<CreateCustomNotificationResponseDto> {
    return this.service.create(user.id, dto);
  }

  /**************************find all notifications************************** */
  @Get()
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.FIND_ALL,
    type: GetCustomNotificationsResponseDto,
  })
  findAll(
    @Query() query: GetCustomNotificationsDto,
  ): Promise<GetCustomNotificationsResponseDto> {
    return this.service.findAll(query);
  }

  /************************update one notification***************************/ @Patch(
    CUSTOM_NOTIFICATIONS_ROUTE.UPDATE.path,
  )
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.UPDATE,
    type: UpdateCustomNotificationResponseDto,
  })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCustomNotificationDto,
  ): Promise<UpdateCustomNotificationResponseDto> {
    return this.service.update(id, dto);
  }

  /************************delete notifications***************************/
  @Delete()
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.DELETE,
    type: DeleteResponseDto,
  })
  delete(@Body() dto: DeleteNotificationsDto): Promise<DeleteResponseDto> {
    return this.service.delete(dto);
  }

  /************************getStats***************************/
  @Get(CUSTOM_NOTIFICATIONS_ROUTE.STATS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.STATS.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.STATS,
    type: CustomNotificationsStatsResponseDto,
  })
  getStats(): Promise<CustomNotificationsStatsResponseDto> {
    return this.service.getStats();
  }
}
