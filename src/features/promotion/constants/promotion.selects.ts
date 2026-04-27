/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { Prisma } from '@prisma/client';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
const PROMOTION_INCLUDE = {
  products: {
    include: {
      product: {
        select: {
          id: true,
          price: true,
          stockStatus: true,
          stock: true,
          maxQuantityPerOrder: true,
          displayNameKey: { include: { translations: true } },
          descriptionKey: { include: { translations: true } },
          images: { take: 1, orderBy: { order: 'asc' as const } },
        },
      },
    },
  },
  createdBy: { select: { id: true, username: true } },
} satisfies Prisma.PromotionInclude;

export type PromotionWithProducts = Prisma.PromotionGetPayload<{
  include: typeof PROMOTION_INCLUDE;
}>;
export { PROMOTION_INCLUDE };
