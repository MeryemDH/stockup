/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { VALIDATION_MESSAGES } from 'src/utils/constants';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Pagination Query DTO                              */
/* -------------------------------------------------------------------------- */

export class PaginationQueryDto {
  @ApiProperty({ example: 1 })
  @IsInt({ message: VALIDATION_MESSAGES.pagination.page.number })
  @Min(1, { message: VALIDATION_MESSAGES.pagination.page.min })
  @Type(() => Number)
  page: number;

  @ApiProperty({ example: 10 })
  @IsInt({ message: VALIDATION_MESSAGES.pagination.limit.number })
  @Min(1, { message: VALIDATION_MESSAGES.pagination.limit.min })
  @Type(() => Number)
  limit: number;
}
