/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/* ------------------------------------------------------------------------ */
/*                            Mobile Local Auth Guard                       */
/* ------------------------------------------------------------------------ */

@Injectable()
export class MobileLocalGuard extends AuthGuard('mobile-local') {}
