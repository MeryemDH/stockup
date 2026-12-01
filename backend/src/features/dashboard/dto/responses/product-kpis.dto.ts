/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                              Product KPIs DTO                              */
/* -------------------------------------------------------------------------- */
export class ProductKpisDto {
  @ApiProperty({ type: Number }) lowStockAlerts!: number;

  @ApiProperty({ type: Number }) deadStock!: number;

  @ApiProperty({ type: Number }) avgRotation!: number;
}
