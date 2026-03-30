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
  JWT_VERIFICATION_EXPIRES_IN,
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

export interface VerificationTokenPayload {
  phoneNumber: string;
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
   * Generates a verification token signed with JWT_VERIFICATION_SECRET and expired in JWT_VERIFICATION_EXPIRES_IN.
   * @param payload - The payload to sign with the verification token secret.
   * @returns A verification token as a string.
   */
  generateVerificationToken(payload: VerificationTokenPayload): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>('auth.jwtVerificationSecret'),
      expiresIn: JWT_VERIFICATION_EXPIRES_IN,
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

  /**
   * Verifies a verification token by decoding it with the JWT_VERIFICATION_SECRET.
   * Returns the payload if valid, or null if expired/invalid.
   * @param verificationToken - The verification token to verify.
   * @returns The payload of the verification token if valid, or null if not.
   */
  verifyVerificationToken(
    verificationToken: string,
  ): VerificationTokenPayload | null {
    try {
      return this.jwtService.verify<VerificationTokenPayload>(
        verificationToken,
        {
          secret: this.configService.get<string>('auth.jwtVerificationSecret'),
        },
      );
    } catch {
      return null;
    }
  }

  /**
   * Verifies a verification token by decoding it with the JWT_VERIFICATION_SECRET.
   * Returns an object with three possible outcomes:
   * - { success: true; payload: VerificationTokenPayload } if the token is valid.
   * - { success: false; isExpired: false } if the token is invalid.
   * - { success: false; isExpired: true; phoneNumber: string } if the token is expired.
   * @param verificationToken - The verification token to verify.
   * @returns An object with the verification result.
   */
  verifyVerificationTokenDetailed(
    verificationToken: string,
  ):
    | { success: true; payload: VerificationTokenPayload }
    | { success: false; isExpired: false }
    | { success: false; isExpired: true; phoneNumber: string } {
    try {
      const payload = this.jwtService.verify<VerificationTokenPayload>(
        verificationToken,
        {
          secret: this.configService.get<string>('auth.jwtVerificationSecret'),
        },
      );
      return { success: true, payload };
    } catch (error) {
      const isExpired =
        error instanceof Error && error.name === 'TokenExpiredError';

      if (isExpired) {
        const decoded =
          this.jwtService.decode<VerificationTokenPayload>(verificationToken);
        if (decoded?.phoneNumber) {
          return {
            success: false,
            isExpired: true,
            phoneNumber: decoded.phoneNumber,
          };
        }
      }

      return { success: false, isExpired: false };
    }
  }
}
