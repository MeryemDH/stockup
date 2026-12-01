/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AppException } from 'src/common/exceptions/app.exception';
import { DatabaseService } from 'src/database/database.service';
import { ERRORS } from 'src/utils/constants';
import { JwtPayload, SafeUser } from '../types';
import { checkUserStatus } from 'src/utils/helpers/check-user-status.helper';

/* -------------------------------------------------------------------------- */
/*                                 JWT Strategy                              */
/* -------------------------------------------------------------------------- */

/**
 * JWT authentication strategy for validating access tokens.
 * Extracts JWT from Authorization header (Bearer token) and validates it.
 * Returns the authenticated user information.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  /**
   * Constructor for JWTStrategy.
   * @param configService - Configuration service for accessing environment variables.
   * @param databaseService - Database service for accessing database.
   */
  constructor(
    private readonly configService: ConfigService,
    private readonly databaseService: DatabaseService,
  ) {
    super({
      // Extract token from Authorization header: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // Never ignore expiration (false = expired tokens are automatically rejected)
      ignoreExpiration: false,
      // Load secret from environment variables, never hardcode it
      secretOrKey: configService.getOrThrow<string>('auth.jwtAccessSecret'),
      // Validate algorithm to block "alg: none" attack
      algorithms: ['HS256'],
    });
  }

  /**
   * Validate JWT payload and retrieve user from database.
   * @param payload - JWT payload containing user ID and role
   * @returns SafeUser object (without password) with profile or throws if not found
   */
  async validate(payload: JwtPayload): Promise<SafeUser> {
    if (!payload.sub || !payload.role) {
      throw new AppException(ERRORS.auth.invalidTokenPayload);
    }

    const user = await this.databaseService.user.findUnique({
      where: { id: payload.sub },
      include: { profile: true },
    });
    if (!user) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (user.passwordChangedAt) {
      const tokenIssuedAt = payload.iat * 1000;
      if (tokenIssuedAt < user.passwordChangedAt.getTime()) {
        throw new AppException(ERRORS.auth.invalidTokenPayload);
      }
    }

    checkUserStatus(user.accountStatus);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...safeUser } = user;
    return safeUser;
  }
}
