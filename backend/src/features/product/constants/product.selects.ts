/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Prisma } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                             Product Selects                                */
/* -------------------------------------------------------------------------- */
const TRANSLATION_SELECT = {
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
};

const PRODUCT_LIST_SELECT = {
  id: true,
  displayNameId: true,
  descriptionId: true,
  stockStatus: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
  images: {
    select: {
      id: true,
      cloudinaryId: true,
      url: true,
      order: true,
    },
    orderBy: { order: 'asc' as const },
  },
  categories: {
    select: {
      id: true,
      displayNameKey: TRANSLATION_SELECT,
    },
  },
};
const PRODUCT_DETAILS_SELECT = {
  ...PRODUCT_LIST_SELECT,
  price: true,
  stock: true,
  lowStockThreshold: true,
  maxQuantityPerOrder: true,
  displayNameKey: TRANSLATION_SELECT,
  descriptionKey: TRANSLATION_SELECT,
  Discounts: {
    where: {
      Discount: {
        isDisabled: false,
        startDate: { lte: new Date() },
        endDate: { gte: new Date() },
      },
    },
    take: 1,
    select: {
      Discount: {
        select: {
          discountType: true,
          discountValue: true,
        },
      },
    },
  },
} satisfies Prisma.ProductSelect;
type ProductDetailsPayload = Prisma.ProductGetPayload<{
  select: typeof PRODUCT_DETAILS_SELECT;
}>;
export { PRODUCT_LIST_SELECT, PRODUCT_DETAILS_SELECT };
export type { ProductDetailsPayload };
