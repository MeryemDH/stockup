/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';

/**
 * Builds a PageInfoDto from pagination params and total count.
 */
export function buildPageInfo(
  page: number,
  limit: number,
  totalCount: number,
): PageInfoDto {
  const totalPages = Math.ceil(totalCount / limit);

  return {
    currentPage: page,
    totalCount,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}
