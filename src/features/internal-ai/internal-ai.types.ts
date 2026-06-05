export type InternalAiProductSummary = {
  id: string;
  name: string;
};

export type InternalAiProductListResponse = {
  products: InternalAiProductSummary[];
};

export type InternalAiProductPriceResponse = {
  productId: string;
  price: number;
  currency: 'TND';
};

export type InternalAiAvailabilityStatus =
  | 'available'
  | 'limited'
  | 'out_of_stock'
  | 'unknown';

export type InternalAiAvailabilityResponse = {
  availability: InternalAiAvailabilityStatus;
};

export type InternalAiAddToCartResponse = {
  cartId: string;
  productId: string;
  quantity: number;
  status: 'added';
};
