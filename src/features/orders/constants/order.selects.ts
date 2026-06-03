/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Prisma } from '@prisma/client';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const ORDER_ITEM_INCLUDE = {
  product: {
    include: {
      displayNameKey: {
        include: { translations: true },
      },
      images: {
        orderBy: { order: 'asc' as const },
        take: 1,
      },
    },
  },
} satisfies Prisma.OrderItemInclude;

export const ORDER_INCLUDE = {
  items: {
    include: ORDER_ITEM_INCLUDE,
    orderBy: { createdAt: 'asc' as const },
  },
} satisfies Prisma.OrderInclude;

export const ORDER_INCLUDE_WITH_USER = {
  items: {
    include: ORDER_ITEM_INCLUDE,
    orderBy: { createdAt: 'asc' as const },
  },
  user: {
    select: {
      id: true,
      username: true,
      isVerified: true,
      profile: {
        select: {
          phoneNumber: true,
          userImageUrl: true,
          shopName: true,
          address: true,
          mapsUrl: true,
          city: true,
          postalCode: true,
        },
      },
    },
  },
} satisfies Prisma.OrderInclude;

export type OrderWithItems = Prisma.OrderGetPayload<{
  include: typeof ORDER_INCLUDE;
}>;

export type OrderWithItemsAndUser = Prisma.OrderGetPayload<{
  include: typeof ORDER_INCLUDE_WITH_USER;
}>;

export type OrderItemWithProduct = Prisma.OrderItemGetPayload<{
  include: typeof ORDER_ITEM_INCLUDE;
}>;
