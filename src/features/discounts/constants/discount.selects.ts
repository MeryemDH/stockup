/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { Prisma } from '@prisma/client';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
const Discount_INCLUDE = {
  products: {
    include: {
      product: {
        select: {
          id: true,
          price: true,
          stockStatus: true,
          saleUnit: true,
          stock: true,
          maxQuantityPerOrder: true,
          displayNameKey: { include: { translations: true } },
          descriptionKey: { include: { translations: true } },
          images: { take: 1, orderBy: { order: 'asc' as const } },
          categories: {
            select: {
              id: true,
              displayNameKey: { include: { translations: true } },
            },
          },
        },
      },
    },
  },
  createdBy: { select: { id: true, username: true } },
} satisfies Prisma.DiscountInclude;

export type DiscountWithProducts = Prisma.DiscountGetPayload<{
  include: typeof Discount_INCLUDE;
}>;
export { Discount_INCLUDE };
