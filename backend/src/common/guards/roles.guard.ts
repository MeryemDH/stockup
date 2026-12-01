/* ************************************************************************** */
/*                              Dependencies                                  */
/* ************************************************************************** */

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from 'src/utils/enums';
import { AppException } from '../exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';

/* -------------------------------------------------------------------------- */
/*                              Roles Guard                                   */
/* -------------------------------------------------------------------------- */

/**
 * RolesGuard implements Role-Based Access Control (RBAC).
 *
 * How it works:
 * 1. Check if the route has @Roles() decorator (required roles metadata)
 * 2. If no roles are required, allow access
 * 3. If roles are required, check if the current user's role is in the authorized list
 * 4. Deny access if the user's role doesn't match
 *
 * Usage:
 * @Post('admin/delete')
 * @Roles(Role.ADMIN)
 * deleteUser() { ... }
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get the required roles from the route metadata
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If no roles are required, allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Get the user from the request
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // If no user is present, deny access
    if (!user) {
      throw new AppException(ERRORS.nest.accessDenied);
    }

    // Check if the user's role is in the required roles
    if (!requiredRoles.includes(user.role as Role)) {
      throw new AppException(ERRORS.nest.accessDenied);
    }

    return true;
  }
}
