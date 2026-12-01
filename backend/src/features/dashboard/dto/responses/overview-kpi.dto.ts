/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                             Overview KPI DTO                               */
/* -------------------------------------------------------------------------- */

export class OverviewKpiDto {
  @ApiProperty({ type: Number }) totalRevenue!: number;
  @ApiProperty({ type: Number }) revenueGrowth!: number;
  @ApiProperty({ type: Number }) totalOrders!: number;
  @ApiProperty({ type: Number }) ordersGrowth!: number;
  @ApiProperty({ type: Number }) avgBasket!: number;
  @ApiProperty({ type: Number }) avgBasketGrowth!: number;
  @ApiProperty({ type: Number }) activeCustomers!: number;
  @ApiProperty({ type: Number }) customersGrowth!: number;
  @ApiProperty({ type: Number }) conversionRate!: number;
  @ApiProperty({ type: Number }) conversionGrowth!: number;
  @ApiProperty({ type: Number }) revenuePerCustomer!: number;
  @ApiProperty({ type: Number }) lowStockAlerts!: number;
  @ApiProperty({ type: Number }) activePromotions!: number;
}
