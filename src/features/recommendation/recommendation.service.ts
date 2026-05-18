/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DiscountType, Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { LanguageCode } from 'src/utils/enums';

import { ACTION_WEIGHTS } from './constants/action-weights.constant';
import {
  computeSimilarItemsForProduct,
  UserProductMatrix,
} from './algorithms/item-based-cf.algorithm';
import { computeUserBasedScores } from './algorithms/user-based-cf.algorithm';

import { GetRecommendationsQueryDto } from './dto/requests/get-recommendations-query.dto';
import {
  GetRecommendationsResponseDto,
  RecommendationItemDto,
} from './dto/responses/get-recommendations.dto';

import {
  RecommendationProductDiscountDto,
  RecommendationProductDto,
} from './dto/responses/get-recommendation.dto';

import {
  buildRecommendationSelect,
  RecommendationWithProduct,
} from './constants/recommendation.include';
import { GetRecommendationSectionsResponseDto } from './dto/responses/get-recommendation-sections.dto';

/* -------------------------------------------------------------------------- */
/*                           Recommendation Service                           */
/* -------------------------------------------------------------------------- */

@Injectable()
export class RecommendationService {
  constructor(private readonly databaseService: DatabaseService) {}

  /* ------------------------------------------------------------------------ */
  /*                         Compute User-Based CF                             */
  /* ------------------------------------------------------------------------ */

  async compute(userId: string): Promise<void> {
    const allInteractions = await this.databaseService.interaction.findMany({
      where: {
        action: {
          in: ['ADD_TO_CART', 'PURCHASE'],
        },
      },
      select: {
        userId: true,
        productId: true,
        action: true,
      },
    });

    const matrix = this.buildUserProductMatrix(allInteractions);

    const userBasedScores = computeUserBasedScores(
      userId,
      matrix,
      3, // topK: take the 3 most similar users
      50, // topN: calculate up to 50 candidates before pagination
      0.2, // minSimilarity
      2, // minCommonProducts: at least 2 common products
    );

    const frequentlyReorderedScores =
      await this.computeFrequentlyReorderedScores(userId, 20);

    const allScores = [...userBasedScores, ...frequentlyReorderedScores];

    await this.databaseService.recommendation.deleteMany({
      where: {
        userId,
        reason: {
          in: ['USER_BASED_CF', 'FREQUENTLY_REORDERED'],
        },
      },
    });

    if (allScores.length === 0) {
      return;
    }

    const candidateProductIds = allScores.map((item) => item.productId);

    const activeProducts = await this.databaseService.product.findMany({
      where: {
        id: {
          in: candidateProductIds,
        },
        isActive: true,
      },
      select: {
        id: true,
      },
    });

    const activeProductIds = new Set(
      activeProducts.map((product) => product.id),
    );

    const activeScores = allScores.filter((item) =>
      activeProductIds.has(item.productId),
    );

    await Promise.all(
      activeScores.map((item) =>
        this.databaseService.recommendation.create({
          data: {
            userId,
            productId: item.productId,
            score: item.score,
            reason: item.reason,
          },
        }),
      ),
    );
  }

  /* ------------------------------------------------------------------------ */
  /*                         Find My Recommendations                           */
  /* ------------------------------------------------------------------------ */

  async findMyRecommendations(
    userId: string,
    query: GetRecommendationsQueryDto,
    lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    /**
     * Recompute before returning recommendations.
     * This keeps Home recommendations fresh after add to cart and purchases.
     */
    await this.compute(userId);

    const where: Prisma.RecommendationWhereInput = {
      userId,
      reason: 'USER_BASED_CF',
      product: {
        isActive: true,
      },
    };

    const select = buildRecommendationSelect();

    const [recommendations, totalCount] = await Promise.all([
      this.databaseService.recommendation.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          score: 'desc',
        },
        select,
      }),

      this.databaseService.recommendation.count({
        where,
      }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: recommendations.map((recommendation) =>
        this.formatRecommendation(recommendation, lang),
      ),
    };
  }

  /* ------------------------------------------------------------------------ */
  /*                     Find My Recommendation Sections                       */
  /* ------------------------------------------------------------------------ */

  async findMyRecommendationSections(
    userId: string,
    query: GetRecommendationsQueryDto,
    lang: LanguageCode,
  ): Promise<GetRecommendationSectionsResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    /**
     * Recompute before returning recommendation sections.
     * This keeps Home recommendations fresh after add to cart and purchases.
     */
    await this.compute(userId);

    const select = buildRecommendationSelect();

    const userBasedWhere: Prisma.RecommendationWhereInput = {
      userId,
      reason: 'USER_BASED_CF',
      product: {
        isActive: true,
      },
    };

    const frequentlyReorderedWhere: Prisma.RecommendationWhereInput = {
      userId,
      reason: 'FREQUENTLY_REORDERED',
      product: {
        isActive: true,
      },
    };

    const [
      userBasedRecommendations,
      userBasedTotalCount,
      frequentlyReorderedRecommendations,
      frequentlyReorderedTotalCount,
    ] = await Promise.all([
      this.databaseService.recommendation.findMany({
        where: userBasedWhere,
        skip,
        take: limit,
        orderBy: {
          score: 'desc',
        },
        select,
      }),

      this.databaseService.recommendation.count({
        where: userBasedWhere,
      }),

      this.databaseService.recommendation.findMany({
        where: frequentlyReorderedWhere,
        skip,
        take: limit,
        orderBy: {
          score: 'desc',
        },
        select,
      }),

      this.databaseService.recommendation.count({
        where: frequentlyReorderedWhere,
      }),
    ]);

    return {
      userBased: {
        pageInfo: buildPageInfo(page, limit, userBasedTotalCount),
        nodes: userBasedRecommendations.map((recommendation) =>
          this.formatRecommendation(recommendation, lang),
        ),
      },

      frequentlyReordered: {
        pageInfo: buildPageInfo(page, limit, frequentlyReorderedTotalCount),
        nodes: frequentlyReorderedRecommendations.map((recommendation) =>
          this.formatRecommendation(recommendation, lang),
        ),
      },
    };
  }

  /* ------------------------------------------------------------------------ */
  /*                       Find Product Recommendations                         */
  /* ------------------------------------------------------------------------ */

  async findProductRecommendations(
    productId: string,
    query: GetRecommendationsQueryDto,
    lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const matrix = await this.buildProductDetailsUserProductMatrix();

    const similarities = computeSimilarItemsForProduct(
      productId,
      matrix,
      50,
      0.1,
      1,
    );

    const paginatedSimilarities = similarities.slice(skip, skip + limit);

    const productIds = paginatedSimilarities.map((item) => item.productId);

    if (productIds.length === 0) {
      return {
        pageInfo: buildPageInfo(page, limit, 0),
        nodes: [],
      };
    }

    const select = buildRecommendationSelect();

    const products = await this.databaseService.product.findMany({
      where: {
        id: {
          in: productIds,
        },
        isActive: true,
      },
      select: select.product.select,
    });

    const productMap = new Map(
      products.map((product) => [product.id, product]),
    );

    const nodes: RecommendationItemDto[] = [];

    for (const similarity of paginatedSimilarities) {
      const product = productMap.get(similarity.productId);

      if (!product) continue;

      nodes.push({
        id: `product-recommendation-${product.id}`,
        userId: '',
        productId: product.id,
        score: similarity.score,
        reason: similarity.reason,
        createdAt: new Date(),
        updatedAt: new Date(),
        product: this.formatProductForFlutter(product, lang),
      });
    }

    return {
      pageInfo: buildPageInfo(page, limit, similarities.length),
      nodes,
    };
  }

  /* ------------------------------------------------------------------------ */
  /*                        Find Dashboard Recommendations                      */
  /* ------------------------------------------------------------------------ */

  async findDashboardRecommendations(
    query: GetRecommendationsQueryDto,
    lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.RecommendationWhereInput = {
      ...(query.userId && { userId: query.userId }),
      product: {
        isActive: true,
      },
    };

    const select = buildRecommendationSelect();

    const [recommendations, totalCount] = await Promise.all([
      this.databaseService.recommendation.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          score: 'desc',
        },
        select,
      }),

      this.databaseService.recommendation.count({
        where,
      }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: recommendations.map((recommendation) =>
        this.formatRecommendation(recommendation, lang),
      ),
    };
  }

  /* ------------------------------------------------------------------------ */
  /*                  Build Matrix For Product Details Item-Based CF            */
  /* ------------------------------------------------------------------------ */

  private async buildProductDetailsUserProductMatrix(): Promise<UserProductMatrix> {
    const interactions = await this.databaseService.interaction.findMany({
      where: {
        action: 'PURCHASE',
      },
      select: {
        productId: true,
        metadata: true,
      },
    });

    const ordersMap: Record<string, Record<string, number>> = {};

    for (const interaction of interactions) {
      const productId = interaction.productId;

      if (!productId) continue;

      const metadata = interaction.metadata as {
        orderId?: string;
        quantity?: number;
      } | null;

      const orderId = metadata?.orderId;

      /**
       * If there is no orderId, we cannot know which products
       * were bought together.
       */
      if (!orderId) continue;

      if (!ordersMap[orderId]) {
        ordersMap[orderId] = {};
      }

      const quantity = metadata?.quantity ?? 1;

      ordersMap[orderId][productId] =
        (ordersMap[orderId][productId] ?? 0) + quantity;
    }

    const matrix: UserProductMatrix = {};

    for (const [orderId, products] of Object.entries(ordersMap)) {
      const productIds = Object.keys(products);

      /**
       * An order with only one product creates no item-based relation.
       */
      if (productIds.length < 2) continue;

      matrix[orderId] = products;
    }

    return matrix;
  }

  /* ------------------------------------------------------------------------ */
  /*                    Build Matrix For Home User-Based CF                     */
  /* ------------------------------------------------------------------------ */

  private buildUserProductMatrix(
    interactions: { userId: string; productId: string; action: string }[],
  ): UserProductMatrix {
    const matrix: UserProductMatrix = {};

    for (const { userId, productId, action } of interactions) {
      const weight = ACTION_WEIGHTS[action] ?? 0;

      if (!matrix[userId]) {
        matrix[userId] = {};
      }

      matrix[userId][productId] = (matrix[userId][productId] ?? 0) + weight;
    }

    return matrix;
  }

  /* ------------------------------------------------------------------------ */
  /*                              Formatters                                   */
  /* ------------------------------------------------------------------------ */

  private formatRecommendation(
    recommendation: RecommendationWithProduct,
    lang: LanguageCode,
  ): RecommendationItemDto {
    return {
      id: recommendation.id,
      userId: recommendation.userId,
      productId: recommendation.productId,
      score: recommendation.score,
      reason: recommendation.reason ?? undefined,
      createdAt: recommendation.createdAt,
      updatedAt: recommendation.updatedAt,
      product: this.formatProductForFlutter(recommendation.product, lang),
    };
  }

  private formatProductForFlutter(
    product: RecommendationWithProduct['product'],
    lang: LanguageCode,
  ): RecommendationProductDto {
    const activeDiscount = product.Discounts[0]?.discount ?? null;
    const discount = activeDiscount
      ? this.formatDiscount(product.price, activeDiscount)
      : null;

    return {
      id: product.id,
      displayNameId: product.displayNameId,
      descriptionId: product.descriptionId,
      stockStatus: product.stockStatus,
      price: product.price,
      stock: product.stock,
      isActive: product.isActive,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,

      productDisplayName: product.displayNameKey,
      description: product.descriptionKey ?? null,

      categories: product.categories.map((category) => ({
        id: category.id,
        name: this.resolveTranslation(
          category.displayNameKey.translations,
          lang,
        ),
      })),

      images: product.images.map((image) => ({
        cloudinaryId: image.cloudinaryId,
        url: image.url,
        order: image.order,
      })),

      discount,
    };
  }

  private formatDiscount(
    originalPrice: number,
    discount: {
      discountType: DiscountType;
      discountValue: number;
    },
  ): RecommendationProductDiscountDto {
    const discountAmount =
      discount.discountType === DiscountType.PERCENTAGE
        ? (originalPrice * discount.discountValue) / 100
        : discount.discountValue;

    const finalPrice = Math.max(originalPrice - discountAmount, 0);

    return {
      originalPrice,
      discountType: discount.discountType,
      discountValue: discount.discountValue,
      discountAmount,
      finalPrice,
    };
  }

  private resolveTranslation(
    translations: { language: LanguageCode; text: string }[],
    lang: LanguageCode,
  ): string {
    return (
      translations.find((translation) => translation.language === lang)?.text ??
      translations[0]?.text ??
      ''
    );
  }

  private async computeFrequentlyReorderedScores(
    userId: string,
    topN: number = 20,
  ): Promise<{ productId: string; score: number; reason: string }[]> {
    const orderItems = await this.databaseService.orderItem.findMany({
      where: {
        order: {
          userId,
        },
        product: {
          isActive: true,
        },
      },
      select: {
        productId: true,
        quantity: true,
      },
    });

    if (orderItems.length === 0) {
      return [];
    }

    const scoreMap: Record<string, number> = {};

    for (const item of orderItems) {
      scoreMap[item.productId] =
        (scoreMap[item.productId] ?? 0) + (item.quantity ?? 1);
    }

    return Object.entries(scoreMap)
      .map(([productId, score]) => ({
        productId,
        score,
        reason: 'FREQUENTLY_REORDERED',
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topN);
  }
}
