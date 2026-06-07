import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

const PLACEHOLDER_VALUES = ['change-me', 'changeme', 'placeholder', 'todo'];

@Injectable()
export class InternalApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const expectedKey = this.normalizeValue(process.env.INTERNAL_API_KEY);
    const isStrictEnv = ['production', 'staging'].includes(
      process.env.NODE_ENV ?? '',
    );

    if (!expectedKey) {
      if (isStrictEnv) {
        throw new UnauthorizedException('Internal API key is not configured');
      }

      return true;
    }

    if (this.isPlaceholderValue(expectedKey)) {
      throw new UnauthorizedException('Internal API key is not configured');
    }

    const request = context.switchToHttp().getRequest<Request>();
    const providedKey = this.getProvidedKey(request);

    if (providedKey !== expectedKey) {
      throw new UnauthorizedException('Invalid internal API key');
    }

    return true;
  }

  private getProvidedKey(request: Request): string | undefined {
    const authorization = this.normalizeValue(request.headers.authorization);
    const bearerPrefix = 'bearer ';

    if (authorization?.toLowerCase().startsWith(bearerPrefix)) {
      return authorization.slice(bearerPrefix.length).trim();
    }

    return this.normalizeValue(request.headers['x-internal-api-key']);
  }

  private normalizeValue(value: unknown): string | undefined {
    const rawValue = Array.isArray(value) ? value[0] : value;

    if (typeof rawValue !== 'string') {
      return undefined;
    }

    const trimmed = rawValue.trim();

    return trimmed.length > 0 ? trimmed : undefined;
  }

  private isPlaceholderValue(value: string): boolean {
    return PLACEHOLDER_VALUES.includes(value.trim().toLowerCase());
  }
}
