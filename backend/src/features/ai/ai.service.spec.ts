import { Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';

describe('AiService', () => {
  let service: AiService;
  let config: Record<string, string | undefined>;
  let fetchMock: jest.Mock;

  beforeEach(() => {
    config = {
      AI_SERVICE_BASE_URL: 'http://stockup-ai-service:3001/api/v1',
      AI_SERVICE_INTERNAL_API_KEY: 'real-internal-key',
    };
    fetchMock = jest.fn();
    global.fetch = fetchMock;

    jest.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);

    const configService = {
      get: jest.fn((key: string) => config[key]),
    } as unknown as ConfigService;

    service = new AiService(configService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('forwards message and conversationId to AI service', async () => {
    fetchMock.mockResolvedValueOnce(successResponse(aiResponse()));

    await service.chat(
      { message: 'Quel est le prix ?', conversationId: 'c1' },
      { id: 'user-1' },
    );

    expect(fetchMock).toHaveBeenCalledWith(
      'http://stockup-ai-service:3001/api/v1/ai/chat',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          message: 'Quel est le prix ?',
          conversationId: 'c1',
        }),
      }),
    );
  });

  it('sends Authorization Bearer AI_SERVICE_INTERNAL_API_KEY', async () => {
    fetchMock.mockResolvedValueOnce(successResponse(aiResponse()));

    await service.chat({ message: 'Bonjour' }, { id: 'user-1' });

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer real-internal-key',
        }),
      }),
    );
  });

  it('sends stockup user and client headers from authenticated user', async () => {
    fetchMock.mockResolvedValueOnce(successResponse(aiResponse()));

    await service.chat({ message: 'Bonjour' }, { id: 'user-1' });

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          'x-stockup-user-id': 'user-1',
          'x-stockup-client-id': 'user-1',
        }),
      }),
    );
  });

  it('does not accept clientId or userId from request body', async () => {
    fetchMock.mockResolvedValueOnce(successResponse(aiResponse()));

    await service.chat(
      {
        message: 'Bonjour',
        userId: 'body-user',
        clientId: 'body-client',
      } as never,
      { id: 'auth-user' },
    );

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          'x-stockup-user-id': 'auth-user',
          'x-stockup-client-id': 'auth-user',
        }),
        body: JSON.stringify({ message: 'Bonjour' }),
      }),
    );
  });

  it('throws ServiceUnavailableException when AI_SERVICE_BASE_URL is missing', async () => {
    config.AI_SERVICE_BASE_URL = undefined;

    await expect(
      service.chat({ message: 'Bonjour' }, { id: 'user-1' }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('throws ServiceUnavailableException when AI_SERVICE_INTERNAL_API_KEY is placeholder', async () => {
    config.AI_SERVICE_INTERNAL_API_KEY = 'change-me';

    await expect(
      service.chat({ message: 'Bonjour' }, { id: 'user-1' }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('throws ServiceUnavailableException when AI service fails', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: jest.fn(),
    });

    await expect(
      service.chat({ message: 'Bonjour' }, { id: 'user-1' }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
  });

  it('returns direct AI response shape', async () => {
    fetchMock.mockResolvedValueOnce(successResponse(aiResponse()));

    await expect(
      service.chat({ message: 'Bonjour' }, { id: 'user-1' }),
    ).resolves.toEqual(aiResponse());
  });

  it('returns wrapped AI response data shape', async () => {
    fetchMock.mockResolvedValueOnce(
      successResponse({
        success: true,
        data: aiResponse({ action: 'product_suggestions' }),
      }),
    );

    await expect(
      service.chat({ message: 'Bonjour' }, { id: 'user-1' }),
    ).resolves.toEqual(aiResponse({ action: 'product_suggestions' }));
  });
});

function aiResponse(overrides: Record<string, unknown> = {}) {
  return {
    conversationId: 'c1',
    reply: 'Bonjour',
    action: 'none',
    metadata: {},
    ...overrides,
  };
}

function successResponse(payload: unknown) {
  return {
    ok: true,
    status: 200,
    json: jest.fn().mockResolvedValue(payload),
  };
}
