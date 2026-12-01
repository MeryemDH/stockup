import { AiController } from './ai.controller';
import { AiService } from './ai.service';

describe('AiController', () => {
  it('returns AI response shape', async () => {
    const response = {
      conversationId: 'c1',
      reply: 'Bonjour',
      action: 'none' as const,
      metadata: {},
    };
    const aiService = {
      chat: jest.fn().mockResolvedValue(response),
    } as unknown as AiService;
    const controller = new AiController(aiService);

    await expect(
      controller.chat({ message: 'Bonjour' }, { id: 'user-1' } as never),
    ).resolves.toEqual(response);
    expect(aiService.chat).toHaveBeenCalledWith(
      { message: 'Bonjour' },
      { id: 'user-1' },
    );
  });
});
