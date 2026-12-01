/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AppException } from '../../../common/exceptions/app.exception';
import { SafeUser } from 'src/features/auth/types';
import { DatabaseService } from 'src/database/database.service';
import * as bcrypt from 'bcryptjs';
import { DUMMY_HASH, ERRORS } from 'src/utils/constants';
import { checkUserStatus } from 'src/utils/helpers/check-user-status.helper';
import { Role } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                                Local Strategy                              */
/* -------------------------------------------------------------------------- */
/**
 * Passport **local** strategy — authenticates users via email + password.
 *
 * Registered under the `'local'` strategy name so it can be referenced
 * by `@UseGuards(AuthGuard('local'))` on any route that requires
 * credential-based authentication.
 */
@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy, 'local') {
  constructor(private readonly databaseService: DatabaseService) {
    super({ usernameField: 'email', passwordField: 'password' });
  }
  /**
   * Invoked automatically by Passport after extracting credentials from
   * the request body.
   *
   * Validation pipeline:
   * 1. Verify the email/password pair against the database.
   * 2. Throw `invalidCredentials` if no matching user is found.
   * 3. Assert the account is in a valid state (active, not banned, etc.).
   * 4. Return the sanitized user — Passport attaches it to `req.user`.
   *
   * @param email    - Plain-text email extracted from the request body.
   * @param password - Plain-text password extracted from the request body.
   * @returns        The authenticated user without sensitive fields.
   * @throws {AppException} `ERRORS.auth.wrongCredentials` if credentials are wrong.
   * @throws {AppException} A status-related error if the account is not allowed to sign in.
   */
  async validate(email: string, password: string): Promise<SafeUser> {
    const user = await this.databaseService.user.findUnique({
      where: { email },
    });

    const passwordToCheck = user?.password ?? DUMMY_HASH;
    const isPasswordValid = await bcrypt.compare(password, passwordToCheck);

    if (!user || !isPasswordValid) {
      throw new AppException(ERRORS.auth.wrongCredentials);
    }

    checkUserStatus(user.accountStatus);

    if (user.role !== Role.ADMIN && user.role !== Role.SUPPORT) {
      throw new AppException(ERRORS.auth.accessDenied);
    }

    if (!user.isVerified) {
      throw new AppException(ERRORS.auth.accountNotVerified);
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pwd, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
