/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Prisma } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                              Product Selects                               */
/* -------------------------------------------------------------------------- */

export const PRODUCT_LIST_SELECT = {
  id: true,
  name: true,
  description: true,
  price: true,
  stock: true,
  stockStatus: true,
  imageUrl: true,
  isActive: true,
  categories: { select: { id: true, name: true } },
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect;

export const PRODUCT_FULL_SELECT = {
  ...PRODUCT_LIST_SELECT,
  deletedAt: true,
  deletedById: true,
} satisfies Prisma.ProductSelect;
