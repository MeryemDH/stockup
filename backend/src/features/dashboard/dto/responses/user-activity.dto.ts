/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import type { UserActivityType } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                User Activity Item                               */
/* -------------------------------------------------------------------------- */
export class UserActivityItemDto {
  @ApiProperty({
    enum: [
      'CREATED_PRODUCT',
      'UPDATED_PRODUCT',
      'CREATED_CATEGORY',
      'UPDATED_CATEGORY',
      'CREATED_DISCOUNT',
      'UPDATED_DISCOUNT',
      'CHANGED_ORDER_STATUS',
    ],
  })
  type!: UserActivityType;

  @ApiProperty()
  entityId!: string;

  @ApiProperty({ example: 'Running Shoes' })
  entityName!: string;

  @ApiProperty()
  createdAt!: Date;
}

/* -------------------------------------------------------------------------- */
/*                                User Activity Response                               */
/* -------------------------------------------------------------------------- */
export class UserActivityResponseDto {
  @ApiProperty({ type: [UserActivityItemDto] })
  items!: UserActivityItemDto[];

  @ApiProperty()
  hasNextPage!: boolean;
}
