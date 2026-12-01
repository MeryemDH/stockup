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
import { GetInternalUsersQueryDto } from './dto/requests/get-internal-users';
import { GetInternalUsersResponseDto } from './dto/responses/get-internal-users';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/utils/enums';
import { InternalUsersService } from './internal-users.service';
import { CreateInternalUserDto } from './dto/requests/create-internal-users';
import { UpdateInternalUserBodyDto } from './dto/requests/update-internal-user';
import { DeleteInternalUsersBodyDto } from './dto/requests/delete-internal-users';
import { CreateInternalUserResponseDto } from './dto/responses/create-internal-uses';
import { UpdateInternalUserCredentialsDto } from './dto/requests/update-internal-user-credentials';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type { SafeUser } from '../auth/types';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { INTERNAL_USERS_ROUTE } from './constants/internal-users.routes';
import { InternalUsersStatsResponseDto } from './dto/responses/get-internal-users-stats.dto';

/* -------------------------------------------------------------------------- */
/*                             InternalUsers Controller                       */
/* -------------------------------------------------------------------------- */
@Controller(INTERNAL_USERS_ROUTE.BASE)
export class InternalUsersController {
  constructor(private readonly internalUsersService: InternalUsersService) {}

  /*************************************findAll***********************************/
  @Get(INTERNAL_USERS_ROUTE.FIND_ALL.path)
  @ResponseMessage(INTERNAL_USERS_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.FIND_ALL,
    type: GetInternalUsersResponseDto,
  })
  @Roles(Role.ADMIN)
  /**
   * Retrieves all internal users matching the given query.
   * @param query - Query to filter internal users (page, limit, role, accountStatus, search).
   * @returns The matching internal users with their details.
   */
  findAll(
    @Query() query: GetInternalUsersQueryDto,
  ): Promise<GetInternalUsersResponseDto> {
    return this.internalUsersService.findAll(query);
  }

  /***************************************getStats********************************** */
  @Get(INTERNAL_USERS_ROUTE.STATS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(INTERNAL_USERS_ROUTE.STATS.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.STATS,
    type: InternalUsersStatsResponseDto,
  })
  getStats(): Promise<InternalUsersStatsResponseDto> {
    return this.internalUsersService.getStats();
  }

  /***************************************findOne********************************** */
  @Get(INTERNAL_USERS_ROUTE.FIND_ONE.path)
  @ResponseMessage(INTERNAL_USERS_ROUTE.FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.FIND_ONE,
    type: CreateInternalUserResponseDto,
  })
  @Roles(Role.ADMIN)
  findOne(
    @Param('internalUserId') internalUserId: string,
  ): Promise<CreateInternalUserResponseDto> {
    return this.internalUsersService.findOne(internalUserId);
  }
  /*************************************create***********************************/
  @Post(INTERNAL_USERS_ROUTE.CREATE.path)
  @ResponseMessage(INTERNAL_USERS_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.CREATE,
    type: CreateInternalUserResponseDto,
  })
  @Roles(Role.ADMIN)
  /**
   * Creates a new internal user.
   * @param createInternalUserDto - Data to create the internal user.
   * @returns The newly created internal user.
   */
  create(
    @Body() createInternalUserDto: CreateInternalUserDto,
  ): Promise<CreateInternalUserResponseDto> {
    return this.internalUsersService.create(createInternalUserDto);
  }
  /***************************************updateCredentials********************************** */
  @Patch(INTERNAL_USERS_ROUTE.UPDATE_CREDENTIALS.path)
  @ResponseMessage(INTERNAL_USERS_ROUTE.UPDATE_CREDENTIALS.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.UPDATE_CREDENTIALS,
    type: CreateInternalUserResponseDto,
  })
  @Roles(Role.SUPPORT, Role.ADMIN)
  updateCredentials(
    @CurrentUser() user: SafeUser,
    @Body() dto: UpdateInternalUserCredentialsDto,
  ): Promise<CreateInternalUserResponseDto> {
    return this.internalUsersService.updateCredentials(user.id, dto);
  }
  /***************************************Update********************************** */
  @Patch(INTERNAL_USERS_ROUTE.UPDATE.path)
  @ResponseMessage(INTERNAL_USERS_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.UPDATE,
    type: CreateInternalUserResponseDto,
  })
  @Roles(Role.ADMIN)
  update(
    @CurrentUser() caller: SafeUser,
    @Param('internalUserId') internalUserId: string,
    @Body() updateInternalUserBodyDto: UpdateInternalUserBodyDto,
  ): Promise<CreateInternalUserResponseDto> {
    return this.internalUsersService.update(
      internalUserId,
      updateInternalUserBodyDto,
      caller.id,
    );
  }
  /***************************************Delete********************************** */
  @Delete(INTERNAL_USERS_ROUTE.DELETE.path)
  @ResponseMessage(INTERNAL_USERS_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...INTERNAL_USERS_ROUTE.DELETE,
    type: DeleteResponseDto,
  })
  @Roles(Role.ADMIN)
  delete(
    @CurrentUser() caller: SafeUser,
    @Body() deleteInternalUsersBodyDto: DeleteInternalUsersBodyDto,
  ) {
    return this.internalUsersService.delete(
      deleteInternalUsersBodyDto,
      caller.id,
    );
  }

}
