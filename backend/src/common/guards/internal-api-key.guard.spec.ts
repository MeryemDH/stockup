import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { InternalApiKeyGuard } from './internal-api-key.guard';

describe('InternalApiKeyGuard', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('accepts valid Bearer token', () => {
    process.env.NODE_ENV = 'production';
    process.env.INTERNAL_API_KEY = 'real-key';

    const guard = new InternalApiKeyGuard();

    expect(
      guard.canActivate(createContext({ authorization: 'Bearer real-key' })),
    ).toBe(true);
  });

  it('accepts x-internal-api-key', () => {
    process.env.NODE_ENV = 'production';
    process.env.INTERNAL_API_KEY = 'real-key';

    const guard = new InternalApiKeyGuard();

    expect(
      guard.canActivate(createContext({ 'x-internal-api-key': 'real-key' })),
    ).toBe(true);
  });

  it('rejects missing key outside development and test', () => {
    process.env.NODE_ENV = 'staging';
    delete process.env.INTERNAL_API_KEY;

    const guard = new InternalApiKeyGuard();

    expect(() => guard.canActivate(createContext({}))).toThrow(
      UnauthorizedException,
    );
  });

  it('rejects placeholder key outside development and test', () => {
    process.env.NODE_ENV = 'production';
    process.env.INTERNAL_API_KEY = 'change-me';

    const guard = new InternalApiKeyGuard();

    expect(() => guard.canActivate(createContext({}))).toThrow(
      UnauthorizedException,
    );
  });

  it('allows test requests when key is not configured', () => {
    process.env.NODE_ENV = 'test';
    delete process.env.INTERNAL_API_KEY;

    const guard = new InternalApiKeyGuard();

    expect(guard.canActivate(createContext({}))).toBe(true);
  });

  it('rejects explicitly configured placeholder key in development', () => {
    process.env.NODE_ENV = 'development';
    process.env.INTERNAL_API_KEY = 'todo';

    const guard = new InternalApiKeyGuard();

    expect(() => guard.canActivate(createContext({}))).toThrow(
      UnauthorizedException,
    );
  });
});

function createContext(headers: Record<string, string>): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ headers }),
    }),
  } as ExecutionContext;
}
