/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Prisma } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                             Category Selects                                */
/* -------------------------------------------------------------------------- */

const CATEGORY_LIST_SELECT = {
  id: true,
  displayNameId: true,
  descriptionId: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.CategorySelect;

const CATEGORY_DETAILS_SELECT = {
  ...CATEGORY_LIST_SELECT,
  displayNameKey: {
    select: {
      id: true,
      translations: {
        orderBy: { language: 'asc' as const },
        select: {
          id: true,
          text: true,
          language: true,
        },
      },
    },
  },
  descriptionKey: {
    select: {
      id: true,
      translations: {
        orderBy: { language: 'asc' as const },
        select: {
          id: true,
          text: true,
          language: true,
        },
      },
    },
  },
} satisfies Prisma.CategorySelect;

type CategoryDetailsPayload = Prisma.CategoryGetPayload<{
  select: typeof CATEGORY_DETAILS_SELECT;
}>;
export { CATEGORY_LIST_SELECT, CATEGORY_DETAILS_SELECT };
export type { CategoryDetailsPayload };
