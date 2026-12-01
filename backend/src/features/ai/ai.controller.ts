import { Body, Controller, Post } from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import type { MobileUser } from 'src/features/auth/types';
import { Role } from 'src/utils/enums';
import { AiService } from './ai.service';
import { AiChatRequestDto } from './dto/requests/ai-chat-request.dto';
import { AiChatResponseDto } from './dto/responses/ai-chat-response.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  @Roles(Role.CUSTOMER)
  chat(
    @Body() body: AiChatRequestDto,
    @CurrentUser() user: MobileUser,
  ): Promise<AiChatResponseDto> {
    return this.aiService.chat(body, user);
  }
}
