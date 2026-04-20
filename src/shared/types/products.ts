import { StockStatus } from "./enum";

export type Product = {
  id: string;
  price: number;
  stock: number;
  maxQuantityPerOrder?: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  stockStatus: StockStatus;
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