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
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { CustomNotificationsService } from './custom-notifications.service';
import { CUSTOM_NOTIFICATIONS_ROUTE } from './constants/custom-notifications.routes';
import { CreateCustomNotificationDto } from './dto/requests/create-custom-notification.dto';
import { UpdateCustomNotificationDto } from './dto/requests/update-custom-notification.dto';
import { DeleteManyCustomNotificationsDto } from './dto/requests/delete-many-custom-notifications.dto';
import { GetCustomNotificationsDto } from './dto/requests/get-custom-notifications.dto';
import {
  CustomNotificationDto,
  GetCustomNotificationsResponseDto,
} from './dto/responses/custom-notification.dto';

/* -------------------------------------------------------------------------- */
/*                       Custom Notifications Controller                      */
/* -------------------------------------------------------------------------- */

@ApiTags('custom-notifications')
@ApiBearerAuth()
@Roles(Role.ADMIN)
@Controller(CUSTOM_NOTIFICATIONS_ROUTE.BASE)
export class CustomNotificationsController {
  constructor(private readonly service: CustomNotificationsService) {}

  /* ─── POST / — schedule a new notification ──────────────────────────── */
  @Post()
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.CREATE,
    type: CustomNotificationDto,
  })
  create(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateCustomNotificationDto,
  ): Promise<CustomNotificationDto> {
    return this.service.create(userId, dto);
  }

  /* ─── GET / — paginated list ────────────────────────────────────────── */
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

  /* ─── PATCH /:id — edit scheduled notification ──────────────────────── */
  @Patch(CUSTOM_NOTIFICATIONS_ROUTE.UPDATE.path)
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CUSTOM_NOTIFICATIONS_ROUTE.UPDATE,
    type: CustomNotificationDto,
  })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCustomNotificationDto,
  ): Promise<CustomNotificationDto> {
    return this.service.update(id, dto);
  }

  /* ─── DELETE / — delete one or many by ids in body ─────────────────── */
  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ResponseMessage(CUSTOM_NOTIFICATIONS_ROUTE.DELETE.responseMessage)
  delete(@Body() dto: DeleteManyCustomNotificationsDto): Promise<void> {
    return this.service.delete(dto);
  }
}
