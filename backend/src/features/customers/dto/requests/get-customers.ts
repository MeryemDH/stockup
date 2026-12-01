/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsEnum, IsOptional, IsString } from 'class-validator';
import { AccountStatus } from 'src/utils/enums';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Get Customers Query DTO                            */
/* -------------------------------------------------------------------------- */
export class GetCustomersQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(AccountStatus)
  accountStatus?: AccountStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Filter by verification status' })
  @IsOptional()
  isVerified?: string;
}
