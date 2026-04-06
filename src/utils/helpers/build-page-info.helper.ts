/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { MobilePageInfoDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';

/* -------------------------------------------------------------------------- */
/*                             Build Page Info Helper                         */
/* -------------------------------------------------------------------------- */

/**
 * Builds a PageInfoDto from pagination params.
 * @param page - The current page number.
 * @param limit - The number of items per page.
 * @param totalCount - The total number of items.
 * @returns A PageInfoDto with currentPage, totalCount, totalPages, hasNextPage and hasPreviousPage.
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

/**
 * Builds a MobilePageInfoDto from pagination params.
 * @param nextCursor - The id of the next page or null if there isn't one.
 * @param hasNextPage - Whether there is a next page.
 * @returns A MobilePageInfoDto with nextCursor and hasNextPage.
 */
export function buildCursorPageInfo(
  nextCursor: string | null,
  hasNextPage: boolean,
): MobilePageInfoDto {
  return {
    nextCursor,
    hasNextPage,
  };
}
