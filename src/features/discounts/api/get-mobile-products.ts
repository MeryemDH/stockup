/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { localizedText } from '@shared/types/translation';
import { StockStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type MobileProductDiscount = {
  discountType: string;
  discountValue: number;
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
};

type MobileProductImage = {
  cloudinaryId: string;
  url: string;
  order: number;
};

export type MobileProductNode = {
  id: string;
  productDisplayName: localizedText;
  description: localizedText;
  stockStatus: StockStatus;
  stock: number;
  maxQuantityPerOrder: number;
  price: number;
  images: MobileProductImage[];
  discount: MobileProductDiscount | null;
};

type MobileProductsResponse = {
  pageInfo: {
    nextCursor: string | null;
    hasNextPage: boolean;
  };
  nodes: MobileProductNode[];
};

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const getMobileProductsParamsSchema = z.object({
  cursor: z.string().optional(),
  limit: z.number().int().positive().default(20),
  search: z.string().optional(),
  categoryIds: z.array(z.string()).optional()
});

export type GetMobileProductsParams = z.infer<typeof getMobileProductsParamsSchema>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */
export const getMobileProducts = async (
  params: GetMobileProductsParams
): Promise<MobileProductsResponse> => {
  const normalized = getMobileProductsParamsSchema.parse(params);

  const response = await apiClient.get('/products/dashboard/by-categories', {
    params: normalized,
    paramsSerializer: (p) => {
      const searchParams = new URLSearchParams();
      Object.entries(p).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => searchParams.append(key, v));
        } else if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
      return searchParams.toString();
    }
  });

  return response.data;
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */
type UseGetMobileProductsOptions = {
  params?: Partial<GetMobileProductsParams>;
  enabled?: boolean;
};

export const useGetMobileProducts = ({
  params = {},
  enabled = true
}: UseGetMobileProductsOptions = {}) => {
  const normalized = getMobileProductsParamsSchema.parse(params);

  return useQuery({
    queryKey: ['dashboard-products-by-categories', normalized],
    queryFn: () => getMobileProducts(normalized),
    enabled
  });
};
