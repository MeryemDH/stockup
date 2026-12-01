import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AiChatRequestDto {
  @ApiProperty({ example: 'Quel est le prix de Huile de Coco Bio ?' })
  @IsString()
  @IsNotEmpty()
  message!: string;

  @ApiPropertyOptional({ example: 'conversation-id' })
  @IsOptional()
  @IsString()
  conversationId?: string;
}
