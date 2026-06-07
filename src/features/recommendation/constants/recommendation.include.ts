/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Prisma } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                         Recommendation Select                              */
/* -------------------------------------------------------------------------- */

export const buildRecommendationSelect = () =>
  ({
    id: true,
    userId: true,
    productId: true,
    score: true,
    reason: true,
    createdAt: true,
    updatedAt: true,

    product: {
      select: {
        id: true,
        displayNameId: true,
        descriptionId: true,
        price: true,
        stock: true,
        stockStatus: true,
        saleUnit: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        maxQuantityPerOrder: true,
        lowStockThreshold: true,

        displayNameKey: {
          select: {
            id: true,
            translations: {
              select: {
                id: true,
                text: true,
                language: true,
              },
            },
          },
        },

        descriptionKey: {
          select: {
            id: true,
            translations: {
              select: {
                id: true,
                text: true,
                language: true,
              },
            },
          },
        },

        images: {
          take: 1,
          orderBy: {
            order: 'asc' as const,
          },
          select: {
            cloudinaryId: true,
            url: true,
            order: true,
          },
        },

        categories: {
          select: {
            id: true,
            displayNameKey: {
              select: {
                id: true,
                translations: {
                  select: {
                    id: true,
                    text: true,
                    language: true,
                  },
                },
              },
            },
          },
        },

        Discounts: {
          where: {
            discount: {
              startDate: { lte: new Date() },
              endDate: { gte: new Date() },
            },
          },
          take: 1,
          include: {
            discount: true,
          },
        },
      },
    },
  }) satisfies Prisma.RecommendationSelect;

export type RecommendationWithProduct = Prisma.RecommendationGetPayload<{
  select: ReturnType<typeof buildRecommendationSelect>;
}>;
