/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Prisma } from '@prisma/client';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
const Favorite_INCLUDE = {
  product: {
    select: {
      id: true,
      price: true,
      stock: true,
      stockStatus: true,
      saleUnit: true,
      maxQuantityPerOrder: true,
      isActive: true,

      displayNameKey: {
        include: {
          translations: true,
        },
      },
      categories: {
        select: {
          id: true,
          displayNameKey: { include: { translations: true } },
        },
      },
      descriptionKey: {
        include: {
          translations: true,
        },
      },

      images: {
        select: {
          cloudinaryId: true,
          url: true,
          order: true,
        },
        orderBy: {
          order: 'asc' as const,
        },
      },

      Discounts: {
        include: {
          discount: true,
        },
      },
    },
  },
} satisfies Prisma.FavoriteInclude;

export type FavoriteWithProduct = Prisma.FavoriteGetPayload<{
  include: typeof Favorite_INCLUDE;
}>;

export { Favorite_INCLUDE };
