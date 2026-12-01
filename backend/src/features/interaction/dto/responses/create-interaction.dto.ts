/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Create Interaction Response DTO                     */
/* -------------------------------------------------------------------------- */

export class CreateInteractionResponseDto {
  @ApiProperty({
    example: 'clx123interactionid',
    description: 'Interaction unique identifier',
  })
  id!: string;

  @ApiProperty({
    example: 'clx-user-id',
    description: 'User ID who performed the interaction',
  })
  userId!: string;

  @ApiProperty({
    example: 'clx-product-id',
    description: 'Product ID related to the interaction',
  })
  productId!: string;

  @ApiProperty({
    example: 'VIEW',
    description: 'Interaction action',
  })
  action!: string;

  @ApiPropertyOptional({
    example: {
      source: 'product_page',
    },
    description: 'Optional metadata',
  })
  metadata?: Record<string, unknown>;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Creation date',
  })
  createdAt!: Date;
}
