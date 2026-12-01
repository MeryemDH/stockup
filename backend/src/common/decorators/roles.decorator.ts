/****************************************************************************/
/*                                Dependencies                                */
/****************************************************************************/
import { SetMetadata } from '@nestjs/common';
import { Role } from 'src/utils/enums';

/* ------------------------------------------------------------------------ */
/*                                Role decorator                           */
/* ------------------------------------------------------------------------ */

// Key used to store required roles in the handler's metadata

export const ROLES_KEY = 'roles';

// Decorator @Roles(Role.ADMIN, ...) to place on controllers/handlers
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
