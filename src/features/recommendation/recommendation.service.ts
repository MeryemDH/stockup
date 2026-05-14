/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DiscountType, Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { LanguageCode } from 'src/utils/enums';

import { ACTION_WEIGHTS } from './constants/action-weights.constant';
import { computeWeightedScores } from './algorithms/weighted-scoring.algorithm';
import {
  computeItemBasedScores,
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
  RecommendationLocalizedTextDto,
  RecommendationProductDiscountDto,
  RecommendationProductDto,
} from './dto/responses/get-recommendation.dto';

import {
  buildRecommendationSelect,
  RecommendationWithProduct,
} from './constants/recommendation.include';

/* -------------------------------------------------------------------------- */
/*                           Recommendation Service                           */
/* -------------------------------------------------------------------------- */

const HYBRID_WEIGHTS = {
  weighted: 0.5,
  itemBased: 0.2,
  userBased: 0.3,
};

type RecommendationReason =
  | 'WEIGHTED_SCORING'
  | 'ITEM_BASED_CF'
  | 'USER_BASED_CF'
  | 'HYBRID'
  | string;

type CombinedScore = {
  score: number;
  reason: RecommendationReason;
};

type ScoreInput = {
  productId: string;
  score: number;
  reason: string;
};

@Injectable()
export class RecommendationService {
  constructor(private readonly databaseService: DatabaseService) {}

  async compute(userId: string): Promise<void> {
    const allInteractions = await this.databaseService.interaction.findMany({
      select: {
        userId: true,
        productId: true,
        action: true,
      },
    });

    const userInteractions = allInteractions.filter(
      (interaction) => interaction.userId === userId,
    );

    if (userInteractions.length === 0) {
      await this.savePopularProductsAsRecommendations(userId);
      return;
    }

    const matrix = this.buildUserProductMatrix(allInteractions);

    const weightedScores = computeWeightedScores(userInteractions);
    const itemBasedScores = computeItemBasedScores(userId, matrix);
    const userBasedScores = computeUserBasedScores(userId, matrix);

    const hybridScores = this.combineScores(
      weightedScores,
      itemBasedScores,
      userBasedScores,
    );

    /**
     * Section "Recommandé pour vous":
     * - VIEW / CLICK peuvent rester
     * - ADD_TO_CART doit plutôt être dans "Reprendre panier"
     * - PURCHASE doit plutôt être dans "Commander à nouveau"
     */
    const excludedProductIds = new Set(
      userInteractions
        .filter((interaction) =>
          ['ADD_TO_CART', 'PURCHASE'].includes(interaction.action),
        )
        .map((interaction) => interaction.productId),
    );

    const candidateProductIds = Object.keys(hybridScores).filter(
      (productId) => !excludedProductIds.has(productId),
    );

    const activeProducts = await this.databaseService.product.findMany({
      where: {
        id: { in: candidateProductIds },
        isActive: true,
      },
      select: {
        id: true,
      },
    });

    const activeProductIds = new Set(
      activeProducts.map((product) => product.id),
    );

    await this.databaseService.recommendation.deleteMany({
      where: {
        userId,
        productId: {
          in: Array.from(excludedProductIds),
        },
      },
    });

    await Promise.all(
      Object.entries(hybridScores)
        .filter(([productId]) => activeProductIds.has(productId))
        .map(([productId, { score, reason }]) =>
          this.databaseService.recommendation.upsert({
            where: {
              userId_productId: {
                userId,
                productId,
              },
            },
            update: {
              score,
              reason,
            },
            create: {
              userId,
              productId,
              score,
              reason,
            },
          }),
        ),
    );
  }

  async findMyRecommendations(
    userId: string,
    query: GetRecommendationsQueryDto,
    lang: LanguageCode,
  ): Promise<GetRecommendationsResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.RecommendationWhereInput = {
      userId,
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







 private async buildProductDetailsUserProductMatrix(): Promise<UserProductMatrix> {
  const interactions = await this.databaseService.interaction.findMany({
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

  const matrix: UserProductMatrix = {};

  for (const interaction of interactions) {
    if (!matrix[interaction.userId]) {
      matrix[interaction.userId] = {};
    }

    const weight = interaction.action === 'PURCHASE' ? 10 : 5;

    matrix[interaction.userId][interaction.productId] =
      (matrix[interaction.userId][interaction.productId] ?? 0) + weight;
  }

  return matrix;
}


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

  private combineScores(
    weightedScores: ScoreInput[],
    itemBasedScores: ScoreInput[],
    userBasedScores: ScoreInput[],
  ): Record<string, CombinedScore> {
    const combined: Record<string, CombinedScore> = {};

    const contributions: Record<
      string,
      {
        weighted: number;
        itemBased: number;
        userBased: number;
        weightedReason?: string;
      }
    > = {};

    const normalize = (scores: ScoreInput[]) => {
      if (scores.length === 0) return [];

      const max = Math.max(...scores.map((score) => score.score), 1);

      return scores.map((score) => ({
        ...score,
        score: score.score / max,
      }));
    };

    const normalizedWeighted = normalize(weightedScores);
    const normalizedItemBased = normalize(itemBasedScores);
    const normalizedUserBased = normalize(userBasedScores);

    for (const { productId, score, reason } of normalizedWeighted) {
      const contribution = HYBRID_WEIGHTS.weighted * score;

      combined[productId] ??= {
        score: 0,
        reason,
      };

      contributions[productId] ??= {
        weighted: 0,
        itemBased: 0,
        userBased: 0,
      };

      combined[productId].score += contribution;
      contributions[productId].weighted += contribution;
      contributions[productId].weightedReason = reason;
    }

    for (const { productId, score } of normalizedItemBased) {
      const contribution = HYBRID_WEIGHTS.itemBased * score;

      combined[productId] ??= {
        score: 0,
        reason: 'ITEM_BASED_CF',
      };

      contributions[productId] ??= {
        weighted: 0,
        itemBased: 0,
        userBased: 0,
      };

      combined[productId].score += contribution;
      contributions[productId].itemBased += contribution;
    }

    for (const { productId, score } of normalizedUserBased) {
      const contribution = HYBRID_WEIGHTS.userBased * score;

      combined[productId] ??= {
        score: 0,
        reason: 'USER_BASED_CF',
      };

      contributions[productId] ??= {
        weighted: 0,
        itemBased: 0,
        userBased: 0,
      };

      combined[productId].score += contribution;
      contributions[productId].userBased += contribution;
    }

    for (const [productId, contribution] of Object.entries(contributions)) {
      const activeSources = [
        contribution.weighted > 0 ? 'WEIGHTED_SCORING' : null,
        contribution.itemBased > 0 ? 'ITEM_BASED_CF' : null,
        contribution.userBased > 0 ? 'USER_BASED_CF' : null,
      ].filter(Boolean);

      if (activeSources.length > 1) {
        combined[productId].reason = 'HYBRID';
        continue;
      }

      if (contribution.weighted > 0) {
        combined[productId].reason =
          contribution.weightedReason ?? 'WEIGHTED_SCORING';
      } else if (contribution.itemBased > 0) {
        combined[productId].reason = 'ITEM_BASED_CF';
      } else if (contribution.userBased > 0) {
        combined[productId].reason = 'USER_BASED_CF';
      }
    }

    return combined;
  }

  private async savePopularProductsAsRecommendations(
    userId: string,
  ): Promise<void> {
    const popularProducts = await this.databaseService.interaction.groupBy({
      by: ['productId'],
      _count: {
        productId: true,
      },
      orderBy: {
        _count: {
          productId: 'desc',
        },
      },
      take: 10,
    });

    const activeProducts = await this.databaseService.product.findMany({
      where: {
        id: {
          in: popularProducts.map((product) => product.productId),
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

    await Promise.all(
      popularProducts
        .filter(({ productId }) => activeProductIds.has(productId))
        .map(({ productId, _count }) =>
          this.databaseService.recommendation.upsert({
            where: {
              userId_productId: {
                userId,
                productId,
              },
            },
            update: {
              score: _count.productId,
              reason: 'POPULAR',
            },
            create: {
              userId,
              productId,
              score: _count.productId,
              reason: 'POPULAR',
            },
          }),
        ),
    );
  }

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
}