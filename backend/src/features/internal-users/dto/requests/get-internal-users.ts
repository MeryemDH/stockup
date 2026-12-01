/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Role, AccountStatus } from 'src/utils/enums';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Get Internal Users Query DTO                         */
/* -------------------------------------------------------------------------- */
export class GetInternalUsersQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(AccountStatus)
  accountStatus?: AccountStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;
}
