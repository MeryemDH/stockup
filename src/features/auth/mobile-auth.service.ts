/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { SignUpBodyDto } from './dto/requests/sign-up.dto';
import * as bcrypt from 'bcryptjs';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SignUpResponseDto } from './dto/responses/sign-up.dto';

import { JwtHelper } from 'src/utils/helpers/token.helper';
import { OtpService } from 'src/common/modules/twilio/otp/otp.service';
import { generatePin } from 'src/utils/helpers/crypto.helper';
import { getPinExpiry } from 'src/utils/helpers/auth.helper';
import { VerifyPinBodyDto } from './dto/requests/verify-pin.dto';
import { VerifyPinResponseDto } from './dto/responses/verify-pin.dto';
import { ResendPinBodyDto } from './dto/requests/resend-pin.dto';
import { ResendPinResponseDto } from './dto/responses/resend-pin.dto';
import { HashValueHelper } from 'src/utils/helpers/hash-value.helper';
import { v4 as uuid } from 'uuid';
import { JwtRefreshPayload, MobileUser } from './types';
import { REFRESH_TOKEN_TTL_MS } from 'src/utils/constants';
import { MobileSignInResponseDto } from './dto/responses/sign-in-mobile.dto';
import { GetMeResponseDto } from './dto/responses/me.dto';
import { SignOutResponseDto } from './dto/responses/sign-out.dto';

/* -------------------------------------------------------------------------- */
/*                             Mobile Auth Service                            */
/* -------------------------------------------------------------------------- */

@Injectable()
export class MobileAuthService {
  private readonly logger = new Logger(MobileAuthService.name);
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly otpService: OtpService,
    private readonly jwtHelper: JwtHelper,
    private readonly hashValueHelper: HashValueHelper,
  ) {}

  /*************************************signUp***********************************/

  /**
   * Signs up a user with the provided signup information.
   * @param signUpBodyDto - Signup request body.
   * @returns A Promise with a SignUpResponseDto containing user information.
   * @throws AppException if the phone number is already used.
   */
  async signUp(signUpBodyDto: SignUpBodyDto): Promise<SignUpResponseDto> {
    const {
      password,
      username,
      phoneNumber,
      address,
      shopName,
      city,
      postalCode,
      mapsUrl,
      notificationChannel,
    } = signUpBodyDto;

    const existingUser = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
    });
    if (existingUser) {
      throw new AppException(ERRORS.auth.phoneNumberIsAlreadyUsed);
    }

    const hashedPassword = await this.hashValueHelper.hashValue(password);
    const pin = generatePin();
    const hashedPin = await this.hashValueHelper.hashValue(pin);

    const user = await this.databaseService.user.create({
      data: {
        username,
        password: hashedPassword,
        isVerified: false,
        pinCode: hashedPin,
        pinExpiresAt: getPinExpiry(),
        profile: {
          create: {
            shopName,
            phoneNumber,
            address,
            city,
            postalCode,
            mapsUrl,
            notificationChannel,
          },
        },
      },
      include: { profile: true },
    });

    const verificationToken = this.jwtHelper.generateVerificationToken({
      phoneNumber,
    });

    await this.otpService.sendOtp(
      phoneNumber,
      pin,
      user.profile?.notificationChannel || 'SMS',
    );

    return {
      verificationToken,
      user: {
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
      },
    };
  }

  /* *************************************verifyPin***********************************/

  /**
   * Verifies a user's PIN.
   * Called by AuthController after receiving a PIN verification request.
   * Returns a Promise with a VerifyPinResponseDto containing a boolean indicating
   *  whether the PIN was valid.
   * Throws an AppException if the user is not found, the account is already
   *  verified, no PIN is found, the PIN has expired, or the PIN is invalid.
   *
   * @param VerifyPinBodyDto - Contains the PIN and verification token.
   * @returns A Promise with a VerifyPinResponseDto containing a boolean indicating
   * whether the PIN was valid.
   * @throws AppException if the user is not found, the account is already verified,
   * no PIN is found, the PIN has expired, the verification token is expired/invalid,
   * or the PIN is invalid.
   */
  async verifyPin(
    verifyPinBodyDto: VerifyPinBodyDto,
  ): Promise<VerifyPinResponseDto> {
    const { pin, verificationToken } = verifyPinBodyDto;

    const tokenResult =
      this.jwtHelper.verifyVerificationTokenDetailed(verificationToken);

    if (!tokenResult.success) {
      if (tokenResult.isExpired) {
        throw new AppException(ERRORS.auth.verificationTokenExpired);
      }
      throw new AppException(ERRORS.auth.invalidVerificationToken);
    }

    const profile = await this.databaseService.profile.findUnique({
      where: {
        phoneNumber: tokenResult.payload.phoneNumber,
      },
      include: { user: true },
    });

    if (!profile) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (profile.user.isVerified) {
      throw new AppException(ERRORS.auth.userAlreadyVerified);
    }

    if (!profile.user.pinCode || !profile.user.pinExpiresAt) {
      throw new AppException(ERRORS.auth.noPinFound);
    }

    if (new Date() > profile.user.pinExpiresAt) {
      throw new AppException(ERRORS.auth.pinExpired);
    }

    const isPinValid = await bcrypt.compare(pin, profile.user.pinCode);
    if (!isPinValid) {
      throw new AppException(ERRORS.auth.invalidPin);
    }

    await this.databaseService.user.update({
      where: { id: profile.user.id },
      data: {
        isVerified: true,
        pinCode: null,
        pinExpiresAt: null,
      },
    });

    return { pinCodeIsValid: true };
  }

  /* **********************************resendPin***********************************/

  /**
   * Resends a user's PIN.
   * Called by AuthController after receiving a PIN resend request.
   * Returns a Promise with a ResendPinResponseDto containing a boolean indicating
   * whether the PIN was resent successfully.
   * Throws an AppException if the user is not found, the account is already
   *  verified, no PIN is found, the PIN has expired, or the PIN is invalid.
   * @param ResendPinBodyDto - Contains the verification token.
   * @returns A Promise with a ResendPinResponseDto containing a boolean indicating
   * whether the PIN was resent successfully.
   * @throws AppException if the user is not found, the account is already verified,
   * no PIN is found, the PIN has expired, the verification token is expired/invalid,
   * or the PIN is invalid.
   */
  async resendPin(
    resendPinBodyDto: ResendPinBodyDto,
  ): Promise<ResendPinResponseDto> {
    const { verificationToken } = resendPinBodyDto;

    const tokenResult =
      this.jwtHelper.verifyVerificationTokenDetailed(verificationToken);

    if (tokenResult.success) {
      throw new AppException(ERRORS.auth.pinResendTooSoon);
    }

    if (!tokenResult.isExpired) {
      throw new AppException(ERRORS.auth.invalidVerificationToken);
    }

    const { phoneNumber } = tokenResult;

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
      include: { user: true },
    });

    if (!profile) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (profile.user.isVerified) {
      throw new AppException(ERRORS.auth.userAlreadyVerified);
    }

    const pin = generatePin();
    const hashedPin = await this.hashValueHelper.hashValue(pin);

    await this.databaseService.user.update({
      where: { id: profile.user.id },
      data: {
        pinCode: hashedPin,
        pinExpiresAt: getPinExpiry(),
      },
    });

    const newVerificationToken = this.jwtHelper.generateVerificationToken({
      phoneNumber,
    });

    await this.otpService.sendOtp(
      phoneNumber,
      pin,
      profile.notificationChannel,
    );

    return { pinCodeIsSent: true, verificationToken: newVerificationToken };
  }
  /*************************************signIn***********************************/
  async signIn(user: MobileUser): Promise<MobileSignInResponseDto> {
    const jti = uuid();

    const accessToken = this.jwtHelper.generateAccessToken({
      sub: user.id,
      role: user.role,
    });
    const refreshToken = this.jwtHelper.generateRefreshToken({
      sub: user.id,
      jti,
    });

    await this.databaseService.refreshToken.create({
      data: {
        id: jti,
        token: await this.hashValueHelper.hashValue(refreshToken),
        userId: user.id,
        isRevoked: false,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
      },
    });

    return {
      accessToken,
      refreshToken,
      user: {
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
      },
    };
  }
  /*************************************refreshTokens***********************************/
  async mobileRefreshTokens(
    payload: JwtRefreshPayload,
  ): Promise<MobileSignInResponseDto> {
    const { user, oldTokenId } = payload;
    const newJti = uuid();

    const newAccessToken = this.jwtHelper.generateAccessToken({
      sub: user.id,
      role: user.role,
    });
    const newRefreshToken = this.jwtHelper.generateRefreshToken({
      sub: user.id,
      jti: newJti,
    });

    await this.databaseService.$transaction([
      this.databaseService.refreshToken.update({
        where: { id: oldTokenId },
        data: { isRevoked: true },
      }),
      this.databaseService.refreshToken.create({
        data: {
          id: newJti,
          token: await this.hashValueHelper.hashValue(newRefreshToken),
          userId: user.id,
          isRevoked: false,
          expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
        },
      }),
    ]);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      user: {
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
      },
    };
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
  async mobileSignOut(
    refreshToken: string | undefined,
  ): Promise<SignOutResponseDto> {
    if (refreshToken) {
      const payload = this.jwtHelper.verifyRefreshToken(refreshToken);
      if (payload) {
        await this.databaseService.refreshToken.updateMany({
          where: { userId: payload.sub, isRevoked: false },
          data: { isRevoked: true },
        });
      }
    }
    return { refreshTokenIsCleared: true };
  }
}
