/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { DiscountType } from './enum';
import type { MobileProductNode } from '@features/discounts/api/get-mobile-products';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type Promo = {
  id: string;
  name: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  startDate: string;
  endDate: string;
  categoryIds?: string[];
  productIds?: string[];
  selectedProducts?: MobileProductNode[];
};
