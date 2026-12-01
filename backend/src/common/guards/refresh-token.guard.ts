/* ************************************************************************** */
/*                                 Dependencies                               */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/* ------------------------------------------------------------------------ */
/*                            Refresh Token Guard                           */
/* ------------------------------------------------------------------------ */

/**
 * RefreshTokenGuard is a custom authentication guard that extends the default
 * AuthGuard provided by Passport.js.
 * It uses the 'refresh-token' strategy to authenticate users based on their refresh tokens.
 * This guard can be applied to routes that require refresh token authentication, ensuring that
 * only users with valid refresh tokens
 * can access those routes.
 */
@Injectable()
export class RefreshTokenGuard extends AuthGuard('refresh-token') {}
