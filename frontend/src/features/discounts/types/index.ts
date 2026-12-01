/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Types
import { Discount } from '@shared/types/discount';
import { DiscountStatus, DiscountType } from '@shared/types/enum';
import { ProductNode } from '@features/products/types';
import { localizedText } from '@shared/types/translation';
import { PaginateResponse } from '@shared/types/pagination';
import { Product } from '@shared/types/products';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type ProductListNode = Pick<
  Product,
  'id' | 'stockStatus' | 'stock' | 'price' | 'images' | 'maxQuantityPerOrder'
> & {
  productDisplayName: localizedText;
  description: localizedText;
  discount: discountEntity | null;
};

type ProductListResponse = {
  pageInfo: {
    nextCursor: string | null;
    hasNextPage: boolean;
  };
  nodes: ProductListNode[];
};

export type DiscountEditPromo = {
  id: string;
  name: string;
  discountType: DiscountType;
  discountValue: number;
  startDate: string;
  endDate: string;
  categoryIds: string[];
  productIds: string[];
  selectedProducts: ProductListNode[];
};

export type discountEntity = {
  discountType: DiscountType;
  discountValue: number;
  originalPrice: number;
  discountedAmount: number;
  finalPrice: number;
};

type ProductDiscountNode = ProductNode & {
  discount: discountEntity;
};

type DiscountNode = Discount & {
  status: DiscountStatus;
  productCount: number;
  products: ProductDiscountNode[];
  categories: PromotionCategory[];
};

type PromotionCategory = {
  id: string;
  categoryDisplayName: localizedText;
};

/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetDiscounts = PaginateResponse<DiscountNode>;

type ApiCreateDiscount = {
  data: DiscountNode;
};

type ApiUpdateDiscount = ApiCreateDiscount;

type ApiDeleteDiscount = {
  data: {
    deletedCount: number;
  };
};

export type {
  ProductListNode,
  DiscountNode,
  PromotionCategory,
  ApiGetDiscounts,
  ApiCreateDiscount,
  ApiUpdateDiscount,
  ApiDeleteDiscount,
  ProductListResponse
};
