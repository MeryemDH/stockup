import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type AiChatAction =
  | 'none'
  | 'cart_updated'
  | 'clarification_required'
  | 'product_suggestions';

export class AiChatResponseDto {
  @ApiProperty({ example: 'conversation-id' })
  conversationId!: string;

  @ApiProperty({ example: 'Le prix est 12.5 TND.' })
  reply!: string;

  @ApiProperty({
    enum: [
      'none',
      'cart_updated',
      'clarification_required',
      'product_suggestions',
    ],
  })
  action!: AiChatAction;

  @ApiPropertyOptional({ type: Object })
  metadata?: Record<string, unknown>;
}
