import { DiscountType } from '../enums';

export function applyDiscount(
  price: number,
  promo: { discountType: DiscountType; discountValue: number } | null,
): { finalPrice: number; discountAmount: number } {
  if (!promo) return { finalPrice: price, discountAmount: 0 };

  const discountAmount =
    promo.discountType === DiscountType.PERCENTAGE
      ? price * (promo.discountValue / 100)
      : Math.min(promo.discountValue, price);

  return { discountAmount, finalPrice: Math.max(0, price - discountAmount) };
}
