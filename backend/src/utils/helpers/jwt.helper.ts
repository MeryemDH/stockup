/**************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role } from 'src/utils/enums';
import {
  JWT_ACCESS_EXPIRES_IN,
  JWT_REFRESH_EXPIRES_IN,
} from '../constants/security.constant';

/*-------------------------------------------------------------------------- */
/*                                 Types                                     */
/*-------------------------------------------------------------------------- */

export interface AccessTokenPayload {
  sub: string;
  role: Role;
}

export interface RefreshTokenPayload {
  sub: string;
  jti: string;
}

/*-------------------------------------------------------------------------- */
/*                                 JWT Helper                                */
/*-------------------------------------------------------------------------- */

/**
 * JwtHelper class for generating and verifying JWT tokens.
 * @class JwtHelper
 */
@Injectable()
export class JwtHelper {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Generates an access token signed with JWT_ACCESS_SECRET and expired in JWT_ACCESS_EXPIRES_IN.
   * @param payload - The payload to sign with the access token secret.
   * @returns An access token as a string.
   */
  generateAccessToken(payload: AccessTokenPayload): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>('auth.jwtAccessSecret'),
      expiresIn: JWT_ACCESS_EXPIRES_IN,
    });
  }

  /**
   * Generates a refresh token signed with JWT_REFRESH_SECRET and expired in JWT_REFRESH_EXPIRES_IN.
   * @param payload - The payload to sign with the refresh token secret.
   * @returns A refresh token as a string.
   */
  generateRefreshToken(payload: RefreshTokenPayload): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>('auth.jwtRefreshSecret'),
      expiresIn: JWT_REFRESH_EXPIRES_IN,
    });
  }

  /**
   * Verifies a refresh token by decoding it with the JWT_REFRESH_SECRET and returns the payload if valid, or null if not.
   * @param token - The refresh token to verify.
   * @returns The payload of the refresh token if valid, or null if not.
   */
  verifyRefreshToken(token: string): RefreshTokenPayload | null {
    try {
      return this.jwtService.verify<RefreshTokenPayload>(token, {
        secret: this.configService.get<string>('auth.jwtRefreshSecret'),
      });
    } catch {
      return null;
    }
  }
}
