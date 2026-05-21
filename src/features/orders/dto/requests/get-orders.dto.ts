/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional, PickType } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { OrderStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                         Get My Orders Query DTO (mobile)                   */
/* -------------------------------------------------------------------------- */
export class GetMyOrdersQueryDto extends PickType(GetMobileQueryDto, [
  'cursor',
  'limit',
  'lang',
]) {}

/* -------------------------------------------------------------------------- */
/*                    Get My Order Items Query DTO (mobile)                    */
/* -------------------------------------------------------------------------- */
export class GetMyOrderQueryDto extends PickType(GetMobileQueryDto, [
  'cursor',
  'limit',
  'lang',
]) {}

/* -------------------------------------------------------------------------- */
/*                      Get Orders Dashboard Query DTO                        */
/* -------------------------------------------------------------------------- */
export class GetOrdersDashboardQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: OrderStatus })
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @ApiPropertyOptional({
    description: 'Search by order number or customer name',
  })
  @IsOptional()
  @IsString()
  search?: string;
}
