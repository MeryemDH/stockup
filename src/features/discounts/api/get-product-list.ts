/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '@lib/api-client';
import { ProductListResponse } from '../types';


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
): Promise<ProductListResponse> => {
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
