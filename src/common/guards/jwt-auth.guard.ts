/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { AuthGuard } from '@nestjs/passport';
import { Injectable, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { ERRORS } from 'src/utils/constants';
import { AppException } from '../exceptions/app.exception';

/* -------------------------------------------------------------------------- */
/*                            JWT Auth Guard                                */
/* -------------------------------------------------------------------------- */

/**
 * JWT authentication guard that extends the default AuthGuard provided by Passport.js.
 * Validates access tokens from the Authorization header (Bearer token).
 *
 * This guard can be applied to routes that require JWT authentication, ensuring that
 * only authenticated users with a valid access token can access protected resources.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private readonly reflector: Reflector) {
    super();
  }

  /**
   * Determines if the given request is allowed to proceed.
   * Checks if the route is marked as public via the @Public() decorator.
   * If the route is public, returns true.
   * Otherwise, calls the parent canActivate method to check if the request is authenticated.
   * @param context - The execution context of the request.
   * @returns A boolean indicating whether the request is allowed to proceed.
   */
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();

  if (
    request.path === '/metrics' ||
    request.path === '/api/v1/metrics'
  ) {
    return true;
  }

  const isPublic = this.reflector.getAllAndOverride<boolean>(
    IS_PUBLIC_KEY,
    [
      context.getHandler(),
      context.getClass(),
    ],
  );

  if (isPublic) return true;

  return super.canActivate(context);
}

  /**
   * Handles the result of the canActivate method.
   * If an error occurs or no user is found, throws an AppException with the "authRequired" error message.
   * Otherwise, returns the user object.
   * @param err - The error from the canActivate method.
   * @param user - The user object from the canActivate method.
   * @returns The user object if no error occurs, or throws an AppException otherwise.
   */
  handleRequest(err: any, user: any) {
    if (err || !user) {
      throw new AppException(ERRORS.auth.authRequired);
    }
    return user;
  }
}
