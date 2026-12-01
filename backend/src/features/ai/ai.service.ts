import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { MobileUser } from 'src/features/auth/types';
import { AiChatRequestDto } from './dto/requests/ai-chat-request.dto';
import {
  AiChatAction,
  AiChatResponseDto,
} from './dto/responses/ai-chat-response.dto';

type AiServicePayload = {
  conversationId?: unknown;
  reply?: unknown;
  action?: unknown;
  metadata?: unknown;
};

const PLACEHOLDER_VALUES = ['change-me', 'changeme', 'placeholder', 'todo'];
const AI_CHAT_ACTIONS: AiChatAction[] = [
  'none',
  'cart_updated',
  'clarification_required',
  'product_suggestions',
];

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly timeoutMs = 10000;

  constructor(private readonly configService: ConfigService) {}

  async chat(
    body: AiChatRequestDto,
    user: Pick<MobileUser, 'id'>,
  ): Promise<AiChatResponseDto> {
    const baseUrl = this.getAiServiceBaseUrl();
    const internalApiKey = this.getInternalApiKey();
    const userId = user.id;

    try {
      const response = await fetch(`${baseUrl}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${internalApiKey}`,
          'x-stockup-user-id': userId,
          'x-stockup-client-id': userId,
        },
        body: JSON.stringify({
          message: body.message,
          ...(body.conversationId && { conversationId: body.conversationId }),
        }),
        signal: AbortSignal.timeout(this.timeoutMs),
      });

      if (!response.ok) {
        this.logger.warn(
          `AI service chat failed with status ${response.status}`,
        );
        throw this.createUnavailableException();
      }

      const payload = this.unwrapAiServiceResponse(await response.json());

      return this.toAiChatResponse(payload);
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        throw error;
      }

      this.logger.warn('AI service chat request failed');
      throw this.createUnavailableException();
    }
  }

  private getAiServiceBaseUrl(): string {
    const baseUrl = this.configService
      .get<string>('AI_SERVICE_BASE_URL')
      ?.trim()
      .replace(/\/+$/, '');

    if (!baseUrl || this.isPlaceholderValue(baseUrl)) {
      throw this.createUnavailableException();
    }

    return baseUrl;
  }

  private getInternalApiKey(): string {
    const apiKey = this.configService
      .get<string>('AI_SERVICE_INTERNAL_API_KEY')
      ?.trim();

    if (!apiKey || this.isPlaceholderValue(apiKey)) {
      throw this.createUnavailableException();
    }

    return apiKey;
  }

  private unwrapAiServiceResponse(payload: unknown): AiServicePayload {
    if (
      payload !== null &&
      typeof payload === 'object' &&
      Object.prototype.hasOwnProperty.call(payload, 'data')
    ) {
      return (payload as { data: AiServicePayload }).data;
    }

    return payload as AiServicePayload;
  }

  private toAiChatResponse(payload: AiServicePayload): AiChatResponseDto {
    if (
      payload === null ||
      typeof payload !== 'object' ||
      typeof payload.conversationId !== 'string' ||
      typeof payload.reply !== 'string' ||
      !this.isAiChatAction(payload.action)
    ) {
      throw this.createUnavailableException();
    }

    return {
      conversationId: payload.conversationId,
      reply: payload.reply,
      action: payload.action,
      metadata: this.toMetadata(payload.metadata),
    };
  }

  private toMetadata(value: unknown): Record<string, unknown> {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }

    return {};
  }

  private isAiChatAction(value: unknown): value is AiChatAction {
    return (
      typeof value === 'string' &&
      AI_CHAT_ACTIONS.includes(value as AiChatAction)
    );
  }

  private isPlaceholderValue(value: string): boolean {
    return PLACEHOLDER_VALUES.includes(value.trim().toLowerCase());
  }

  private createUnavailableException(): ServiceUnavailableException {
    return new ServiceUnavailableException(
      'AI assistant is temporarily unavailable. Please try again shortly.',
    );
  }
}
