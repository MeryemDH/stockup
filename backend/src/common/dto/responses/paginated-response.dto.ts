/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                              Page Info DTO                                 */
/* -------------------------------------------------------------------------- */

export class PageInfoDto {
  @ApiProperty({ example: 1 })
  currentPage!: number;

  @ApiProperty({ example: 50 })
  totalCount!: number;

  @ApiProperty({ example: 5 })
  totalPages!: number;

  @ApiProperty({ example: true })
  hasNextPage!: boolean;

  @ApiProperty({ example: false })
  hasPreviousPage!: boolean;
}

/* -------------------------------------------------------------------------- */
/*                          Paginated Response DTO                            */
/* -------------------------------------------------------------------------- */

export class PaginatedResponseDto<T> {
  @ApiProperty({ type: PageInfoDto })
  pageInfo!: PageInfoDto;
  nodes!: T[];
}
