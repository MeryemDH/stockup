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
import { computeFrequentlyReorderedScores } from './algorithms/frequently-reordered.algorithm';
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
  /*                    Compute and Save User Recommendations                   */
  /* ------------------------------------------------------------------------ */

  async compute(userId: string): Promise<void> {
    // Get all useful user interactions for recommendation calculation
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

    // Build user-product matrix from interactions
    const matrix = this.buildUserProductMatrix(allInteractions);

    // Calculate recommendations using user-based collaborative filtering
    const userBasedScores = computeUserBasedScores(
      userId,
      matrix,
      3,
      50,
      0.2,
      2,
    );

    // Calculate frequently reordered product recommendations
    const frequentlyReorderedScores =
      await this.computeFrequentlyReorderedScores(userId, 20);

    // Merge all recommendation scores
    const allScores = [...userBasedScores, ...frequentlyReorderedScores];

    const reasonsToRecompute = ['USER_BASED_CF', 'FREQUENTLY_REORDERED'];

    // If there are no scores, delete old recommendations and stop
    if (allScores.length === 0) {
      await this.databaseService.recommendation.deleteMany({
        where: {
          userId,
          reason: {
            in: reasonsToRecompute,
          },
        },
      });

      return;
    }

    const candidateProductIds = [
      ...new Set(allScores.map((item) => item.productId)),
    ];

    // Keep only active products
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

    // Deduplicate by productId + reason
    const uniqueScoresMap = new Map<string, (typeof activeScores)[number]>();

    for (const item of activeScores) {
      const key = `${item.productId}:${item.reason}`;
      const existing = uniqueScoresMap.get(key);

      if (!existing || item.score > existing.score) {
        uniqueScoresMap.set(key, item);
      }
    }

    const uniqueScores = Array.from(uniqueScoresMap.values());

    // Delete old recommendations and insert new ones safely
    await this.databaseService.$transaction(async (tx) => {
      await tx.recommendation.deleteMany({
        where: {
          userId,
          reason: {
            in: reasonsToRecompute,
          },
        },
      });

      if (uniqueScores.length === 0) {
        return;
      }

      await tx.recommendation.createMany({
        data: uniqueScores.map((item) => ({
          userId,
          productId: item.productId,
          score: item.score,
          reason: item.reason,
        })),
        skipDuplicates: true,
      });
    });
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

    // Filter only current user's active product recommendations
    const where: Prisma.RecommendationWhereInput = {
      userId,
      reason: 'USER_BASED_CF',
      product: {
        isActive: true,
      },
    };

    const select = buildRecommendationSelect();

    // Get recommendations and total count in parallel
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

    const select = buildRecommendationSelect();

    // User-based recommendations filter
    const userBasedWhere: Prisma.RecommendationWhereInput = {
      userId,
      reason: 'USER_BASED_CF',
      product: {
        isActive: true,
      },
    };

    // Frequently reordered recommendations filter
    const frequentlyReorderedWhere: Prisma.RecommendationWhereInput = {
      userId,
      reason: 'FREQUENTLY_REORDERED',
      product: {
        isActive: true,
      },
    };

    // Get both recommendation sections in parallel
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

    // Build matrix based on products bought together
    const matrix = await this.buildProductDetailsUserProductMatrix();

    // Calculate similar products for the selected product
    const similarities = computeSimilarItemsForProduct(
      productId,
      matrix,
      50,
      0.1,
      1,
    );

    const paginatedSimilarities = similarities.slice(skip, skip + limit);

    const productIds = paginatedSimilarities.map((item) => item.productId);

    // Return empty result if no similar products found
    if (productIds.length === 0) {
      return {
        pageInfo: buildPageInfo(page, limit, 0),
        nodes: [],
      };
    }

    const select = buildRecommendationSelect();

    // Get active recommended products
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

    // Format products in the same order as similarity result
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

    // Admin can filter recommendations by userId
    const where: Prisma.RecommendationWhereInput = {
      ...(query.userId && { userId: query.userId }),
      product: {
        isActive: true,
      },
    };

    const select = buildRecommendationSelect();

    // Get dashboard recommendations with pagination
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
    // Get purchased products with their order metadata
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

    // Group products by orderId
    for (const interaction of interactions) {
      const productId = interaction.productId;

      if (!productId) continue;

      const metadata = interaction.metadata as {
        orderId?: string;
        quantity?: number;
      } | null;

      const orderId = metadata?.orderId;

      // Ignore products without orderId
      if (!orderId) continue;

      if (!ordersMap[orderId]) {
        ordersMap[orderId] = {};
      }

      const quantity = metadata?.quantity ?? 1;

      ordersMap[orderId][productId] =
        (ordersMap[orderId][productId] ?? 0) + quantity;
    }

    const matrix: UserProductMatrix = {};

    // Keep only orders with at least two products
    for (const [orderId, products] of Object.entries(ordersMap)) {
      const productIds = Object.keys(products);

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

    // Convert interactions into weighted user-product scores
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
    // Format recommendation response for Flutter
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
    // Get active discount if available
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
      saleUnit: product.saleUnit,
      isActive: product.isActive,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,

      productDisplayName: product.displayNameKey,
      description: product.descriptionKey ?? null,

      // Format categories with translated names
      categories: product.categories.map((category) => ({
        id: category.id,
        name: this.resolveTranslation(
          category.displayNameKey.translations,
          lang,
        ),
      })),

      // Format product images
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
    // Calculate discount amount depending on discount type
    const discountAmount =
      discount.discountType === DiscountType.PERCENTAGE
        ? (originalPrice * discount.discountValue) / 100
        : discount.discountValue;

    // Prevent negative final price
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
    // Return requested language translation or fallback to first translation
    return (
      translations.find((translation) => translation.language === lang)?.text ??
      translations[0]?.text ??
      ''
    );
  }

  /* ------------------------------------------------------------------------ */
  /*                   Compute Frequently Reordered Products                   */
  /* ------------------------------------------------------------------------ */

  private async computeFrequentlyReorderedScores(
    userId: string,
    topN: number = 20,
  ): Promise<{ productId: string; score: number; reason: string }[]> {
    // Get confirmed order items for the current user
    const orderItems = await this.databaseService.orderItem.findMany({
      where: {
        order: {
          userId,
          status: 'CONFIRMED',
        },
        product: {
          isActive: true,
          stock: {
            gt: 0,
          },
        },
      },
      select: {
        productId: true,
        orderId: true,
        quantity: true,
        order: {
          select: {
            createdAt: true,
          },
        },
      },
    });

    // Stop if the user has no confirmed order items
    if (orderItems.length === 0) {
      return [];
    }

    // Calculate products that are often reordered by the user
    return computeFrequentlyReorderedScores(
      orderItems.map((item) => ({
        productId: item.productId,
        orderId: item.orderId,
        quantity: item.quantity,
        orderedAt: item.order.createdAt,
      })),
      topN,
    );
  }
  /* -------------------------------------------------------------------------- */
  /*                    Recalculate Recommendations For User                    */
  /* -------------------------------------------------------------------------- */

  async recalculateForUser(userId: string): Promise<void> {
    await this.compute(userId);
  }
}
