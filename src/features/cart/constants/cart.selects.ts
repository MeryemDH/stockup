export const PRODUCT_CART_SELECT = {
  id: true,
  price: true,
  stock: true,
  stockStatus: true,
  isActive: true,
  maxQuantityPerOrder: true,
  displayNameKey: {
    include: { translations: true },
  },
  images: {
    orderBy: { order: 'asc' as const },
    take: 1,
    select: { url: true },
  },
  categories: {
    select: { id: true },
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
      promotion: {
        select: {
          id: true,
          name: true,
          discountType: true,
          discountValue: true,
        },
      },
    },
    take: 1,
  },
};
