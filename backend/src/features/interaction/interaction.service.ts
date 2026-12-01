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
import { RecommendationService } from '../recommendation/recommendation.service';

/* -------------------------------------------------------------------------- */
/*                             Interaction Service                            */
/* -------------------------------------------------------------------------- */

@Injectable()
export class InteractionService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly recommendationService: RecommendationService,
  ) {}

  /**
   * Creates a new interaction for a user on a product.
   *
   * Validates upfront that the target product exists and is active (isActive: true).
   * The `metadata` field is a free Json object that stores the action context:
   * position in the list, source (search/category/home), time spent, etc.
   * This contextual data enriches the recommendation scoring later on.
   */
  async create(
    userId: string,
    createInteractionBodyDto: CreateInteractionBodyDto,
  ): Promise<CreateInteractionResponseDto> {
    // Ensure the target product exists and is active before logging the interaction
    const product = await this.databaseService.product.findFirst({
      where: {
        id: createInteractionBodyDto.productId,
        isActive: true,
      },
      select: { id: true },
    });

    if (!product) {
      throw new AppException(ERRORS.product.productNotFound);
    }

    // Create the interaction — metadata defaults to {} if not provided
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
    /// Trigger recommendation computation asynchronously after logging the interaction
    this.recommendationService.compute(userId).catch((err) => {
      console.error('Recommendation compute failed:', err);
    });

    return this.format(interaction);
  }

  /**
   * Returns the paginated interactions of the currently logged-in user.
   *
   * The `userId` is always included in the where clause → a customer can never
   * access another user's interactions (strong data isolation).
   * Optional filters: productId (interactions on a specific product),
   * action (filter by type: VIEW, ADD_TO_CART, etc.).
   */
  async findMyInteractions(
    userId: string,
    query: GetInteractionsQueryDto,
  ): Promise<GetInteractionsResponseDto> {
    const { page, limit, productId, action } = query;
    const skip = (page - 1) * limit; // Offset calculation for pagination

    // userId always present → enforces per-user data isolation
    const where: Prisma.InteractionWhereInput = {
      userId,
      ...(productId && { productId }),
      ...(action && { action }),
    };

    // Run data fetch and total count in parallel for performance
    const [interactions, totalCount] = await Promise.all([
      this.databaseService.interaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }, // Most recent first
        select: {
          id: true,
          userId: true,
          productId: true,
          action: true,
          metadata: true,
          createdAt: true,
        },
      }),
      this.databaseService.interaction.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: interactions.map((interaction) => this.format(interaction)),
    };
  }

  /**
   * Returns all interactions across all users without any userId filter.
   * Intended for admin/support dashboard use — global behavior analysis.
   *
   * Same pagination mechanism as findMyInteractions, but the where clause
   * does not include userId → full cross-user visibility.
   * This data can also be used to train or adjust the recommendation engine.
   */
  async findDashboardInteractions(
    query: GetInteractionsQueryDto,
  ): Promise<GetInteractionsResponseDto> {
    const { page, limit, productId, action } = query;
    const skip = (page - 1) * limit;

    // No userId filter → all interactions are accessible
    const where: Prisma.InteractionWhereInput = {
      ...(productId && { productId }),
      ...(action && { action }),
    };

    // Run data fetch and total count in parallel for performance
    const [interactions, totalCount] = await Promise.all([
      this.databaseService.interaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          userId: true,
          productId: true,
          action: true,
          metadata: true,
          createdAt: true,
        },
      }),
      this.databaseService.interaction.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: interactions.map((interaction) => this.format(interaction)),
    };
  }

  /**
   * Formats a raw Prisma interaction record into the response DTO.
   * Explicitly casts `Prisma.JsonValue` to `Record<string, unknown>`
   * to match the expected DTO type.
   */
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
