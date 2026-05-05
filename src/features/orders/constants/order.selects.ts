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

export type OrderWithItems = Prisma.OrderGetPayload<{
  include: typeof ORDER_INCLUDE;
}>;

export type OrderItemWithProduct = Prisma.OrderItemGetPayload<{
  include: typeof ORDER_ITEM_INCLUDE;
}>;
