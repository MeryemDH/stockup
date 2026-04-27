import { Prisma } from '@prisma/client';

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
      promotions: {
        where: {
          promotion: {
            isDisabled: false,
            startDate: { lte: new Date() },
            endDate: { gte: new Date() },
          },
        },
        include: {
          promotion: true,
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

export type CartItemWithProduct = Prisma.CartItemGetPayload<{
  include: typeof CART_ITEM_INCLUDE;
}>;
