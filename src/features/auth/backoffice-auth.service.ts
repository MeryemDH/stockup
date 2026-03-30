/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import * as bcrypt from 'bcryptjs';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SignInResponseDto } from './dto/responses/sign-in.dto';
import {
  REFRESH_TOKEN_TTL_MS,
  RESET_TOKEN_EXPIRY_MINUTES,
} from 'src/utils/constants';
import { JwtRefreshPayload, MobileUser, SafeUser } from './types';
import { JwtHelper } from 'src/utils/helpers/token.helper';
import { v4 as uuid } from 'uuid';
import { Response } from 'express';
import { AUTH_ROUTE } from 'src/features/auth/constants/auth.routes';
import { checkUserStatus } from 'src/utils/helpers/check-user-status.helper';
import { RefreshTokensResponseDto } from './dto/responses/refresh-tokens.dto';
import { SignOutResponseDto } from './dto/responses/sign-out.dto';
import {
  REFRESH_TOKEN_COOKIE_CLEAR_OPTIONS,
  REFRESH_TOKEN_COOKIE_SET_OPTIONS,
} from 'src/config/cookie.config';
import { GetMeResponseDto } from './dto/responses/me.dto';
import { ForgotPasswordBodyDto } from './dto/requests/forgot-password.dto';
import { ForgotPasswordResponseDto } from './dto/responses/forgot-password.dto';
import { MailService } from 'src/common/modules/mail/mail.service';
import { generateRandomHex, hashToken } from 'src/utils/helpers/crypto.helper';
import { AccountStatus } from '@prisma/client';
import { ResetPasswordBodyDto } from './dto/requests/reset-password.dto';
import { ResetPasswordResponseDto } from './dto/responses/reset-password';
import { UserMapper } from 'src/common/mappers/auth.mapper';
import { HashValueHelper } from 'src/utils/helpers/hash-value.helper';

/* -------------------------------------------------------------------------- */
/*                                 Auth Service                               */
/* -------------------------------------------------------------------------- */

@Injectable()
export class BackOfficeAuthService {
  private readonly logger = new Logger(BackOfficeAuthService.name);
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly mailService: MailService,
    private readonly jwtHelper: JwtHelper,
    private readonly hashValueHelper: HashValueHelper,
  ) {}

  /* ************************************signIn***********************************/
  /**
   * Signs in a user and returns an access token along with
   * user information and a refresh token.
   *
   * @param user - SafeUser object containing user information
   * @param res - Express Response object to set cookies
   * @returns Promise with SignInResponseDto containing access token and user information
   */
  async signIn(user: SafeUser, res: Response): Promise<SignInResponseDto> {
    const jti = uuid();

    const accessToken = this.jwtHelper.generateAccessToken({
      sub: user.id,
      role: user.role,
    });

    const refreshToken = this.jwtHelper.generateRefreshToken({
      sub: user.id,
      jti,
    });

    const hashedRefreshToken =
      await this.hashValueHelper.hashValue(refreshToken);

    await this.databaseService.refreshToken.create({
      data: {
        id: jti,
        token: hashedRefreshToken,
        userId: user.id,
        isRevoked: false,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
      },
    });

    this.setRefreshTokenCookie(res, refreshToken);

    return {
      accessToken,
      user: UserMapper(user),
    };
  }

  /**
   * Sets a cookie for the refresh token on the response object.
   * The cookie is httpOnly, secure when in production, sameSite is strict, and has a max age of REFRESH_TOKEN_TTL_MS.
   * The cookie is set on the path AUTH_ROUTE.BASE.
   * @param res - Express Response object to set the cookie on.
   * @param token - The refresh token to set as the cookie value.
   */
  private setRefreshTokenCookie(res: Response, token: string): void {
    res.cookie(
      AUTH_ROUTE.AUTH_COOKIES.REFRESH_TOKEN,
      token,
      REFRESH_TOKEN_COOKIE_SET_OPTIONS,
    );
  }

  /*************************************refreshTokens***********************************/
  async refreshTokens(
    JWTRefreshPayload: JwtRefreshPayload,
    res: Response,
  ): Promise<RefreshTokensResponseDto> {
    // Re-verify status on each rotation — an account can be banned between refreshes
    const { user, oldTokenId } = JWTRefreshPayload;
    const newJti = uuid();
    const newAccessToken = this.jwtHelper.generateAccessToken({
      sub: user.id,
      role: user.role,
    });
    const newRefreshToken = this.jwtHelper.generateRefreshToken({
      sub: user.id,
      jti: newJti,
    });

    // Atomic transaction: revoke old token + create new one
    await this.databaseService.$transaction([
      this.databaseService.refreshToken.update({
        where: { id: oldTokenId },
        data: { isRevoked: true },
      }),
      this.databaseService.refreshToken.create({
        data: {
          id: newJti,
          token: await this.hashValueHelper.hashValue(newRefreshToken),
          userId: user!.id,
          isRevoked: false,
          expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
        },
      }),
    ]);

    this.setRefreshTokenCookie(res, newRefreshToken);

    return { accessToken: newAccessToken, user: UserMapper(user) };
  }
  async revokeAllUserTokens(userId: string): Promise<void> {
    await this.databaseService.refreshToken.updateMany({
      where: { userId, isRevoked: false },
      data: { isRevoked: true },
    });
  }

  /*************************************getMe***********************************/

  /**
   * Retrieves the current authenticated user's profile information.
   * @param user - MobileUser object containing user information
   * @returns Promise with GetMeResponseDto containing user profile information
   */
  async getMe(user: MobileUser): Promise<GetMeResponseDto> {
    return {
      id: user.id,
      username: user.username,
      isVerified: user.isVerified,
      profile: {
        phoneNumber: user.profile?.phoneNumber || '',
        shopName: user.profile?.shopName || '',
        address: user.profile?.address || '',
        city: user.profile?.city || '',
        postalCode: user.profile?.postalCode || '',
        mapsUrl: user.profile?.mapsUrl || '',
      },
    };
  }

  /*************************************signOut***********************************/

  /**
   * Signs out the current user by invalidating their refresh token.
   * If a valid refresh token is provided, it will be revoked.
   * The user's refresh token cookie will be cleared and the response will contain a generic confirmation message.
   * @throws AppException if the user is not found or if the account is inactive
   * @returns A promise containing the generic response { refreshTokenIsCleared: true }
   */
  async signOut(
    refreshTokenCookie: string,
    res: Response,
  ): Promise<SignOutResponseDto> {
    if (refreshTokenCookie) {
      const payload = this.jwtHelper.verifyRefreshToken(refreshTokenCookie);
      if (payload) {
        await this.databaseService.refreshToken.updateMany({
          where: { userId: payload.sub, isRevoked: false },
          data: { isRevoked: true },
        });
      }
    }

    res.clearCookie(
      AUTH_ROUTE.AUTH_COOKIES.REFRESH_TOKEN,
      REFRESH_TOKEN_COOKIE_CLEAR_OPTIONS,
    );
    return { refreshTokenIsCleared: true };
  }

  /*************************************forgotPassword***********************************/

  /**
   * Forgot password endpoint.
   * Handles the forgot password request and sends a reset link to the user.
   * @throws AppException if the user is not found or if the account is inactive
   * @returns A promise containing the generic response { email, isEmailSent: true }
   */
  async forgotPassword(
    forgotPasswordBodyDto: ForgotPasswordBodyDto,
  ): Promise<ForgotPasswordResponseDto> {
    const { email } = forgotPasswordBodyDto;
    const user = await this.databaseService.user.findUnique({
      where: { email },
    });

    if (!user || user.accountStatus !== AccountStatus.ACTIVE) {
      return { email, isEmailSent: true };
    }
    const existingToken = await this.databaseService.resetToken.findFirst({
      where: {
        userId: user.id,
        used: false,
        expiresAt: { gt: new Date() },
      },
    });

    if (existingToken) {
      throw new AppException(ERRORS.auth.resetPasswordTokenIsNotExpired);
    }
    // 1. Generate a cryptographically secure random token (32 bytes → 64 hex chars)
    const resetPasswordToken = generateRandomHex();
    // 2. Hash it — we store only the hash, never the raw value
    const tokenHash = hashToken(resetPasswordToken);
    // 3. Persist the reset token record
    const expiresAt = new Date(
      Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000,
    );

    await this.databaseService.resetToken.create({
      data: {
        tokenHash,
        expiresAt,
        used: false,
        userId: user.id,
      },
    });

    this.logger.log(`Reset token created for user ${user.id}`);

    // 4. Send the email (fire-and-forget; errors handled inside MailService)
    await this.mailService.sendResetPasswordEmail(email, resetPasswordToken);

    return {
      email: forgotPasswordBodyDto.email,
      isEmailSent: true,
    };
  }

  /*************************************resetPassword***********************************/

  /**
   * Resets the user's password.
   * @throws AppException if the reset token is invalid, expired, or the same as the current password
   * @returns A promise containing the generic response { passwordIsReset: true }
   */
  async resetPassword(
    ResetPasswordBodyDto: ResetPasswordBodyDto,
  ): Promise<ResetPasswordResponseDto> {
    const { resetPasswordToken, newPassword } = ResetPasswordBodyDto;

    const tokenHash = hashToken(resetPasswordToken);

    const resetToken = await this.databaseService.resetToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!resetToken)
      throw new AppException(ERRORS.auth.invalidResetPasswordToken);

    if (resetToken.used)
      throw new AppException(ERRORS.auth.invalidResetCredentials);

    if (resetToken.expiresAt < new Date()) {
      const rawToken = generateRandomHex();
      const newTokenHash = hashToken(rawToken);
      const expiresAt = new Date(
        Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000,
      );

      await this.databaseService.$transaction([
        this.databaseService.resetToken.update({
          where: { id: resetToken.id },
          data: { used: true },
        }),
        this.databaseService.resetToken.create({
          data: {
            tokenHash: newTokenHash,
            expiresAt,
            used: false,
            userId: resetToken.userId,
          },
        }),
      ]);

      if (resetToken.user.email) {
        await this.mailService.sendResetPasswordEmail(
          resetToken.user.email,
          rawToken,
        );
      }

      throw new AppException(ERRORS.auth.resetPasswordTokenIsExpired);
    }

    const user = resetToken.user;

    checkUserStatus(user!.accountStatus);

    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (isSamePassword) {
      throw new AppException(ERRORS.auth.samePassword);
    }

    const hashedPassword = await this.hashValueHelper.hashValue(newPassword);

    await this.databaseService.$transaction([
      this.databaseService.user.update({
        where: { id: user.id },
        data: { password: hashedPassword, passwordChangedAt: new Date() },
      }),
      this.databaseService.resetToken.update({
        where: { id: resetToken.id },
        data: { used: true },
      }),
      this.databaseService.refreshToken.deleteMany({
        where: { userId: user.id },
      }),
    ]);

    this.logger.log(`Password successfully reset for user ${user.id}`);

    return { passwordIsReset: true };
  }
}
