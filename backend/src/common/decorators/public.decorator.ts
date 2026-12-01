/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { SetMetadata } from '@nestjs/common';

/* -------------------------------------------------------------------------- */
/*                            Public Decorator                                */
/* -------------------------------------------------------------------------- */

/**
 * Decorator to mark a route as public, allowing access without authentication.
 */
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
