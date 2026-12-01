/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';

/* ************************************************************************ */
/*                                   DTO                                    */
/* ************************************************************************ */
export class GetSuggestedProductsDashboardQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'Samsung' })
  @IsOptional()
  @IsString()
  search?: string;
}
