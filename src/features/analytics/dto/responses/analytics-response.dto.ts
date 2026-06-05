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
export class ActiveUsersSessionsAnalyticsDto {
  @ApiProperty({ example: '20260604' })
  event_date!: string;

  @ApiProperty({ example: 120 })
  active_users!: number;

  @ApiProperty({ example: 45 })
  sessions!: number;
}

export class TopAddedToCartProductAnalyticsDto {
  @ApiProperty({ example: 'product_123' })
  product_id!: string;

  @ApiProperty({ example: 'Coca Cola 1L' })
  product_name!: string;

  @ApiProperty({ example: 35 })
  add_to_cart_count!: number;
}

export class TopPurchasedProductAnalyticsDto {
  @ApiProperty({ example: 'product_123' })
  product_id!: string;

  @ApiProperty({ example: 'Coca Cola 1L' })
  product_name!: string;

  @ApiProperty({ example: 18 })
  purchase_count!: number;

  @ApiProperty({ example: 42 })
  total_quantity!: number;

  @ApiProperty({ example: 350.5 })
  total_revenue!: number;
}

export class ViewedNotPurchasedProductAnalyticsDto {
  @ApiProperty({ example: 'product_123' })
  product_id!: string;

  @ApiProperty({ example: 'Coca Cola 1L' })
  product_name!: string;

  @ApiProperty({ example: 1500 })
  views!: number;

  @ApiProperty({ example: 240 })
  add_to_cart_count!: number;

  @ApiProperty({ example: 0 })
  purchases!: number;

  @ApiProperty({ example: 16 })
  conversion_rate!: number;
}

export class TopSearchTermAnalyticsDto {
  @ApiProperty({ example: 'lait' })
  search_term!: string;

  @ApiProperty({ example: 'catalogue' })
  source!: string;

  @ApiProperty({ example: 8 })
  average_results_count!: number;

  @ApiProperty({ example: 28 })
  searches!: number;
}

export class ZeroResultSearchAnalyticsDto {
  @ApiProperty({ example: 'chips spicy' })
  search_term!: string;

  @ApiProperty({ example: 'catalogue' })
  source!: string;

  @ApiProperty({ example: 12 })
  zero_result_count!: number;
}

export class AnalyticsSummaryDto {
  @ApiProperty({ example: 12480 })
  total_sessions!: number;

  @ApiProperty({ example: 247 })
  average_session_duration_seconds!: number;

  @ApiProperty({ example: '4m 7s' })
  average_session_duration_label!: string;

  @ApiProperty({ example: 12480 })
  total_users!: number;

  @ApiProperty({ example: 3210 })
  new_users!: number;

  @ApiProperty({ example: 9270 })
  returning_users!: number;
}

export class DeviceBreakdownAnalyticsDto {
  @ApiProperty({ example: 'ANDROID' })
  platform!: string;

  @ApiProperty({ example: 820 })
  users!: number;

  @ApiProperty({ example: 72.4 })
  percentage!: number;
}
