import { DiscountType, SaleUnit, StockStatus } from "./enum";

export type Product = {
  id: string;
  price: number;
  stock: number;
  maxQuantityPerOrder?: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  stockStatus: StockStatus;
  saleUnit: SaleUnit;
  descriptionId?: string | null;
  displayNameId: string;
  images: ProductImage[];
};

export type ProductImage = {
  id: string;
  cloudinaryId: string;
  url: string;
  order: number;
  createdAt: Date;
  productId: string;
};


export type MobileProductDiscount = {
  discountType: DiscountType;
  discountValue: number;
  originalPrice: number;
  discountedAmount: number;
  finalPrice: number;
};

