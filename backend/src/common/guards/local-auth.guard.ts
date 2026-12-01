/* ************************************************************************** */
/*                                 Dependencies                               */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/* ------------------------------------------------------------------------ */
/*                            Local Auth Guard                              */
/* ------------------------------------------------------------------------ */

/**
 * LocalAuthGuard is a custom authentication guard that extends the default AuthGuard provided by Passport.js.
 * It uses the 'local' strategy to authenticate users based on their credentials (e.g., email and password).
 * This guard can be applied to routes that require user authentication, ensuring that only authenticated users
 *  can access those routes.
 */
@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {}
