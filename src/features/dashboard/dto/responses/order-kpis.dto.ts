/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                              Order KPIs DTO                                */
/* -------------------------------------------------------------------------- */
export class OrderKpisDto {
  @ApiProperty({ type: Number }) totalOrders!: number;

  @ApiProperty({ type: Number }) totalOrdersGrowth!: number;

  @ApiProperty({ type: Number }) cancelled!: number;

  @ApiProperty({ type: Number }) cancelledGrowth!: number;

  @ApiProperty({ type: Number }) cancellationRate!: number;

  @ApiProperty({ type: Number }) cancellationRateGrowth!: number;

  @ApiProperty({ type: Number }) avgProcessingHours!: number;

  @ApiProperty({ type: Number }) avgProcessingHoursGrowth!: number;
}
