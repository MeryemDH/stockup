/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import { Request } from 'express';
import * as bcrypt from 'bcryptjs';
import { JwtHelper } from 'src/utils/helpers/jwt.helper';
import { DatabaseService } from 'src/database/database.service';
import { AUTH_ROUTE, ERRORS } from 'src/utils/constants';
import { AppException } from 'src/common/exceptions/app.exception';
import { checkUserStatus } from 'src/utils/helpers/check-user-status.helper';
import { AuthService } from '../auth.service';
import { JwtRefreshPayload } from '../types';

/* -------------------------------------------------------------------------- */
/*                                 Local Strategy                            */
/* -------------------------------------------------------------------------- */

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'refresh-token',
) {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtHelper: JwtHelper,
    private readonly authService: AuthService,
  ) {
    super();
  }

  /**
   * Validate a refresh token provided in the 'refresh_token' cookie.
   * Steps:
   * 1. Get the raw token from the cookie.
   * 2. Verify the JWT signature and payload.
   * 3. Retrieve the active refresh tokens for the user from the database (includes user info).
   * 4. Compare the raw token with the active tokens' hashes using bcrypt.compare.
   * 5. Verify that the user's account is ACTIVE (not inactive/disabled).
   * 6. If the token is not matched or user is inactive, throw an exception.
   * If valid, return an object containing the user ID and the old token ID.
   * @throws AppException if the token is invalid, expired, already used, or user is inactive.
   */
  async validate(req: Request): Promise<JwtRefreshPayload> {
    // Step 1: Read the HttpOnly cookie
    const rawToken: string | undefined =
      req.cookies?.[AUTH_ROUTE.AUTH_COOKIES.REFRESH_TOKEN];
    if (!rawToken) {
      throw new AppException(ERRORS.auth.missingRefreshToken);
    }

    // Step 2: Verify JWT signature
    const payload = this.jwtHelper.verifyRefreshToken(rawToken);
    if (!payload) {
      throw new AppException(ERRORS.auth.invalidRefreshToken);
    }

    // Step 3: Load active tokens for the user from database
    const activeTokens = await this.databaseService.refreshToken.findMany({
      where: {
        userId: payload.sub,
        isRevoked: false,
        expiresAt: { gt: new Date() },
      },
      include: {
        user: true,
      },
    });

    // Step 4: Compare raw token with stored hashes using bcrypt.compare
    let matchedToken: (typeof activeTokens)[0] | null = null;
    for (const dbToken of activeTokens) {
      const isMatch = await bcrypt.compare(rawToken, dbToken.token);
      if (isMatch) {
        matchedToken = dbToken;
        break;
      }
    }

    // REUSE DETECTION: revoked or unknown token → possible compromise
    if (!matchedToken) {
      await this.databaseService.refreshToken.updateMany({
        where: { userId: payload.sub, isRevoked: false },
        data: { isRevoked: true },
      });
      throw new AppException(ERRORS.auth.invalidRefreshToken);
    }
    try {
      checkUserStatus(matchedToken.user.accountStatus);
    } catch (error) {
      await this.authService.revokeAllUserTokens(matchedToken.userId);
      throw error;
    }
    const user = await this.databaseService.user.findUniqueOrThrow({
      where: { id: matchedToken.userId },
      include: { profile: true },
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pwd, ...userWithoutPassword } = user;

    // Step 5: Valid token → rotation is handled in auth.service
    return {
      user: userWithoutPassword,
      oldTokenId: matchedToken.id,
    };
  }
}
