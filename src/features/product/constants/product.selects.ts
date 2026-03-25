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
  isActive: true,
  imageUrl: true,
  categories: { select: { id: true, name: true } },
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect;
