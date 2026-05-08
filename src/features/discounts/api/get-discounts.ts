/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Libs Dependencies
import { queryOptions, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

// Lib
import { apiClient } from '@lib/api-client';

// Types
import { ApiGetDiscounts } from '../types';
import { QueryConfig } from '@lib/react-query';

// Schemas
import {
  limitQueryParamSchema,
  pageQueryParamSchema
} from '@shared/schemas/query-params.schema';
import { queryKeys } from '@shared/constants/query-keys';
import { DiscountStatus, DiscountType } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */

export const getDiscountsQueryParamsSchema = z.object({
  page: pageQueryParamSchema.default(1),
  limit: limitQueryParamSchema.default(10),
  status: z
    .enum([
      DiscountStatus.ACTIVE,
      DiscountStatus.SCHEDULED,
      DiscountStatus.EXPIRED
    ])
    .optional(),
  discountType: z
    .enum([DiscountType.PERCENTAGE, DiscountType.AMOUNT])
    .optional(),
  search: z.string().optional()
});

/* -------------------------------------------------------------------------- */
/*                                     Types                                  */
/* -------------------------------------------------------------------------- */

export type GetDiscountsQueryParamsInput = z.infer<
  typeof getDiscountsQueryParamsSchema
>;

/* -------------------------------------------------------------------------- */
/*                                     Api                                    */
/* -------------------------------------------------------------------------- */

export const getDiscounts = (
  params: GetDiscountsQueryParamsInput
): Promise<ApiGetDiscounts> => {
  return apiClient.get('/discount', { params});
};

/* -------------------------------------------------------------------------- */
/*                                     Options                                */
/* -------------------------------------------------------------------------- */

type GetDiscountsQueryOptionsParams = {
  queryParamsInput?: Partial<GetDiscountsQueryParamsInput>;
};

type UseGetDiscountsOptions = {
  queryParamsInput?: Partial<GetDiscountsQueryParamsInput>;
  queryConfig?: QueryConfig<typeof getDiscountsQueryOptions>;
};

/* -------------------------------------------------------------------------- */
/*                          Query Options                                     */
/* -------------------------------------------------------------------------- */

export const getDiscountsQueryOptions = ({
  queryParamsInput = {}
}: GetDiscountsQueryOptionsParams) => {
  const normalized = getDiscountsQueryParamsSchema.parse(queryParamsInput);
  const key = [queryKeys.discounts.getDiscounts.key, normalized];

  return queryOptions({
    queryKey: key,
    queryFn: () => getDiscounts(normalized)
  });
};

/* -------------------------------------------------------------------------- */
/*                                     Hook                                   */
/* -------------------------------------------------------------------------- */

export const useGetDiscounts = ({
  queryParamsInput,
  queryConfig
}: UseGetDiscountsOptions = {}) => {
  return useQuery({
    ...getDiscountsQueryOptions({ queryParamsInput }),
    ...queryConfig
  });
};
