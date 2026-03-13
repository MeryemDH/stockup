// src/category/constants/category.selects.ts

import { Prisma } from '@prisma/client';

const CATEGORY_LIST_SELECT = {
  id: true,
  name: true,
  description: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.CategorySelect;

const CATEGORY_FULL_SELECT = {
  ...CATEGORY_LIST_SELECT,
  deletedAt: true,
  deletedById: true,
} satisfies Prisma.CategorySelect;

export { CATEGORY_LIST_SELECT, CATEGORY_FULL_SELECT };
