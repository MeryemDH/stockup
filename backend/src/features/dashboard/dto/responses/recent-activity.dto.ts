/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { ActivityType, ActorType } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                Activity Item                               */
/* -------------------------------------------------------------------------- */
export class ActivityItemDto {
  @ApiProperty({ enum: ['NEW_ORDER', 'NEW_CUSTOMER', 'ORDER_STATUS_CHANGED'] })
  type!: ActivityType;

  @ApiProperty({ enum: ['CUSTOMER', 'SUPPORT', 'ADMIN'] })
  actorType!: ActorType;

  @ApiProperty({ example: 'john_doe' })
  username!: string;

  @ApiProperty()
  userId!: string;

  @ApiPropertyOptional()
  orderId?: string;

  @ApiPropertyOptional({ example: '#ORD-2026-001' })
  orderNumber?: string;

  @ApiPropertyOptional({ example: 'CONFIRMED' })
  orderStatus?: string;

  @ApiProperty()
  createdAt!: Date;
}

export class RecentActivityResponseDto {
  @ApiProperty({ type: [ActivityItemDto] })
  items!: ActivityItemDto[];

  @ApiProperty()
  hasNextPage!: boolean;
}
