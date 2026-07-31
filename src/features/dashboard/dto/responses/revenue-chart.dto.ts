/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Revenue Chart Point DTO                          */
/* -------------------------------------------------------------------------- */
export class RevenueChartPointDto {
  @ApiProperty() date!: string;

  @ApiProperty({ type: Number }) revenue!: number;
}

/* -------------------------------------------------------------------------- */
/*                          Revenue Chart Response DTO                        */
/* -------------------------------------------------------------------------- */
export class RevenueChartResponseDto {
  @ApiProperty({ type: [RevenueChartPointDto] }) items!: RevenueChartPointDto[];
}
