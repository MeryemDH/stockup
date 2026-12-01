/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/* ------------------------------------------------------------------------ */
/*                            Current User decorator                        */
/* ------------------------------------------------------------------------ */

/**
 * Decorator to get the current user from the request.
 * @param _data - Not used.
 * @param ctx - The execution context of the request.
 * @returns The current user from the request.
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
