/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AppException } from 'src/common/exceptions/app.exception';
import { DatabaseService } from 'src/database/database.service';
import { ERRORS } from 'src/utils/constants';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { CreateInteractionBodyDto } from './dto/requests/create-interaction-body.dto';
import { GetInteractionsQueryDto } from './dto/requests/get-interactions-query.dto';
import { CreateInteractionResponseDto } from './dto/responses/create-interaction.dto';
import { GetInteractionsResponseDto } from './dto/responses/get-interactions.dto';

/* -------------------------------------------------------------------------- */
/*                             Interaction Service                            */
/* -------------------------------------------------------------------------- */

@Injectable()
export class InteractionService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(
    userId: string,
    createInteractionBodyDto: CreateInteractionBodyDto,
  ): Promise<CreateInteractionResponseDto> {
    const product = await this.databaseService.product.findFirst({
      where: {
        id: createInteractionBodyDto.productId,
        isActive: true,
      },
      select: {
        id: true,
      },
    });

    if (!product) {
      throw new AppException(ERRORS.product.productNotFound);
    }

    const interaction = await this.databaseService.interaction.create({
      data: {
        userId,
        productId: createInteractionBodyDto.productId,
        action: createInteractionBodyDto.action,
        metadata: (createInteractionBodyDto.metadata ??
          {}) as Prisma.InputJsonValue,
      },
      select: {
        id: true,
        userId: true,
        productId: true,
        action: true,
        metadata: true,
        createdAt: true,
      },
    });

    return this.format(interaction);
  }

  async findMyInteractions(
    userId: string,
    query: GetInteractionsQueryDto,
  ): Promise<GetInteractionsResponseDto> {
    const { page, limit, productId, action } = query;
    const skip = (page - 1) * limit;
    

    const where: Prisma.InteractionWhereInput = {
      userId,
      ...(productId && { productId }),
      ...(action && { action }),
    };

    const [interactions, totalCount] = await Promise.all([
      this.databaseService.interaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          userId: true,
          productId: true,
          action: true,
          metadata: true,
          createdAt: true,
        },
      }),
      this.databaseService.interaction.count({
        where,
      }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: interactions.map((interaction) => this.format(interaction)),
    };
  }

  async findDashboardInteractions(
    query: GetInteractionsQueryDto,
  ): Promise<GetInteractionsResponseDto> {
    const { page, limit, productId, action } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.InteractionWhereInput = {
      ...(productId && { productId }),
      ...(action && { action }),
    };

    const [interactions, totalCount] = await Promise.all([
      this.databaseService.interaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          userId: true,
          productId: true,
          action: true,
          metadata: true,
          createdAt: true,
        },
      }),
      this.databaseService.interaction.count({
        where,
      }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: interactions.map((interaction) => this.format(interaction)),
    };
  }

  private format(interaction: {
    id: string;
    userId: string;
    productId: string;
    action: string;
    metadata: Prisma.JsonValue;
    createdAt: Date;
  }): CreateInteractionResponseDto {
    return {
      id: interaction.id,
      userId: interaction.userId,
      productId: interaction.productId,
      action: interaction.action,
      metadata: interaction.metadata as Record<string, unknown>,
      createdAt: interaction.createdAt,
    };
  }
}
