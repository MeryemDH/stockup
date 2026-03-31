// src/features/auth/guards/mobile-refresh-token.guard.ts

import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class MobileRefreshTokenGuard extends AuthGuard('refresh-token') {
  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    req['isMobile'] = true;
    return super.canActivate(context);
  }
}
