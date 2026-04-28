/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Prisma } from '@prisma/client';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const CART_ITEM_INCLUDE = {
  product: {
    include: {
      displayNameKey: {
        include: { translations: true },
      },
      images: {
        orderBy: { order: 'asc' as const },
        take: 1,
      },
      Discounts: {
        where: {
          Discount: {
            isDisabled: false,
            startDate: { lte: new Date() },
            endDate: { gte: new Date() },
          },
        },
        include: {
          Discount: true,
        },
        take: 1,
      },
    },
  },
} satisfies Prisma.CartItemInclude;

export const CART_INCLUDE = {
  items: {
    include: CART_ITEM_INCLUDE,

    orderBy: { createdAt: 'asc' as const },
  },
} satisfies Prisma.CartInclude;

export type CartWithItems = Prisma.CartGetPayload<{
  include: typeof CART_INCLUDE;
}>;
export const CART_SELECT = {
  id: true,
  updatedAt: true,
  items: {
    orderBy: { createdAt: 'asc' as const },
    include: CART_ITEM_INCLUDE,
  },
} satisfies Prisma.CartSelect;
export type CartItemWithProduct = Prisma.CartItemGetPayload<{
  include: typeof CART_ITEM_INCLUDE;
}>;
