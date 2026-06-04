/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Types
import { discountEntity } from '@features/discounts/types';
import { PaginateResponse } from '@shared/types/pagination';
import { Product } from '@shared/types/products';
import { localizedText } from '@shared/types/translation';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type ProductCategoryNode = {
  id: string;
  categoryDisplayName: localizedText;
};

type ProductNode = Product & {
  categories: ProductCategoryNode[];
  productDisplayName: localizedText;
  description: localizedText;
  productsCount: number;
  lowStockThreshold: number;
  discount: discountEntity | null;
};

/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type ApiGetProducts = PaginateResponse<ProductNode>;

type ApiCreateProduct = {
  data: {
    id: string;
    displayNameId: string;
    descriptionId: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  };
};

type ApiUpdateProduct = ApiCreateProduct;

type ApiDeleteProduct = {
  data: {
    deletedCount: number;
    archivedCount: number;
  };
};

export type {
  ApiGetProducts,
  ProductNode,
  ApiCreateProduct,
  ApiUpdateProduct,
  ApiDeleteProduct
};
