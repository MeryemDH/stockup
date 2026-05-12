/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                         Create Interaction Body DTO                         */
/* -------------------------------------------------------------------------- */

export const INTERACTION_ACTIONS = [
  'VIEW',
  'CLICK',
  'ADD_TO_CART',
  'PURCHASE',
  'FAVORITE',
  'SEARCH',
] as const;

export type InteractionAction = (typeof INTERACTION_ACTIONS)[number];

export class CreateInteractionBodyDto {
  @ApiProperty({
    example: 'clx-product-id',
    description: 'Product ID related to the interaction',
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({
    example: 'VIEW',
    enum: INTERACTION_ACTIONS,
    description: 'Type of user interaction',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(INTERACTION_ACTIONS)
  action: InteractionAction;

  @ApiPropertyOptional({
    example: {
      source: 'product_page',
      categoryId: 'clx-category-id',
    },
    description: 'Optional contextual information about the interaction',
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}