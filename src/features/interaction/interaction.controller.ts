/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import type { SafeUser } from 'src/features/auth/types';
import { Role } from 'src/utils/enums';
import { INTERACTION_ROUTE } from './constants/interaction.routes';
import { CreateInteractionBodyDto } from './dto/requests/create-interaction-body.dto';
import { GetInteractionsQueryDto } from './dto/requests/get-interactions-query.dto';
import { CreateInteractionResponseDto } from './dto/responses/create-interaction.dto';
import { InteractionService } from './interaction.service';
import { GetInteractionsResponseDto } from './dto/responses/get-interactions.dto';


/* -------------------------------------------------------------------------- */
/*                           Interaction Controller                           */
/* -------------------------------------------------------------------------- */

@Controller(INTERACTION_ROUTE.BASE)
export class InteractionController {
  constructor(private readonly interactionService: InteractionService) {}

  /**
   * Create a new product interaction for the current customer.
   */
  @Post(INTERACTION_ROUTE.CREATE.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(INTERACTION_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...INTERACTION_ROUTE.CREATE,
    type: CreateInteractionResponseDto,
  })
  create(
    @Body() createInteractionBodyDto: CreateInteractionBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreateInteractionResponseDto> {
    return this.interactionService.create(user.id, createInteractionBodyDto);
  }
   
  /**
   * Get the interactions of the current customer.
   */
  @Get(INTERACTION_ROUTE.FIND_MY.path)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(INTERACTION_ROUTE.FIND_MY.responseMessage)
  @SwaggerResponse({
    ...INTERACTION_ROUTE.FIND_MY,
    type: GetInteractionsResponseDto,
  })
  findMyInteractions(
    @Query() query: GetInteractionsQueryDto,
    @CurrentUser() user: SafeUser,
  ): Promise<GetInteractionsResponseDto> {
    return this.interactionService.findMyInteractions(user.id, query);
  }

  /**
   * Get all interactions for dashboard analytics.
   */
  @Get(INTERACTION_ROUTE.DASHBOARD.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(INTERACTION_ROUTE.DASHBOARD.responseMessage)
  @SwaggerResponse({
    ...INTERACTION_ROUTE.DASHBOARD,
    type: GetInteractionsResponseDto,
  })
  findDashboardInteractions(
    @Query() query: GetInteractionsQueryDto,
  ): Promise<GetInteractionsResponseDto> {
    return this.interactionService.findDashboardInteractions(query);
  }
}