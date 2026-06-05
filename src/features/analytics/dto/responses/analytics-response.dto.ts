/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Analytics Response DTOs                           */
/* -------------------------------------------------------------------------- */

export class AnalyticsOverviewItemDto {
  @ApiProperty({ example: 'screen_view' })
  event_name!: string;

  @ApiProperty({ example: 327 })
  total!: number;
}

export class TopViewedProductAnalyticsDto {
  @ApiProperty({ example: 'product_123' })
  product_id!: string;

  @ApiProperty({ example: 'Coca Cola 1L' })
  product_name!: string;

  @ApiProperty({ example: 42 })
  views!: number;
}

export class TopCategoryAnalyticsDto {
  @ApiProperty({ example: 'Boissons' })
  category_name!: string;

  @ApiProperty({ example: 64 })
  clicks!: number;
}

export class ConversionFunnelAnalyticsDto {
  @ApiProperty({ example: 'view_item' })
  event_name!: string;

  @ApiProperty({ example: 120 })
  total!: number;
}

export class RushHourAnalyticsDto {
  @ApiProperty({ example: 2, description: '1 = Sunday, 2 = Monday, ...' })
  day_of_week!: number;

  @ApiProperty({ example: 10 })
  hour!: number;

  @ApiProperty({ example: 250 })
  total_events!: number;
}