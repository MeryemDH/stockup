/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from 'src/database/database.service';
import { SignUpBodyDto } from './dto/requests/sign-up.dto';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SignUpResponseDto } from './dto/responses/sign-up.dto';

import { JwtHelper } from 'src/utils/helpers/token.helper';
import { TwilioVerifyService } from 'src/common/modules/twilio/twilio-verify.service';
import { generateRandomHex, hashToken } from 'src/utils/helpers/crypto.helper';
import { randomInt } from 'crypto';
import * as bcrypt from 'bcryptjs';
import { VerifyPinBodyDto } from './dto/requests/verify-pin.dto';
import { VerifyPinResponseDto } from './dto/responses/verify-pin.dto';
import { ResendPinBodyDto } from './dto/requests/resend-pin.dto';
import { ResendPinResponseDto } from './dto/responses/resend-pin.dto';
import { HashValueHelper } from 'src/utils/helpers/hash-value.helper';
import { v4 as uuid } from 'uuid';
import { JwtRefreshPayload, MobileUser } from './types';
import { REFRESH_TOKEN_TTL_MS, RESET_TOKEN_TTL_MS } from 'src/utils/constants';
import { MobileSignInResponseDto } from './dto/responses/sign-in-mobile.dto';
import { GetMeResponseDto } from './dto/responses/me.dto';
import { SignOutResponseDto } from './dto/responses/sign-out.dto';
import { MobileForgotPasswordDto } from './dto/requests/forget-password-mobile.dto';
import { checkUserStatus } from 'src/utils/helpers/check-user-status.helper';
import { MobileForgotPasswordResponseDto } from './dto/responses/forgot-password-mobile.dto';
import { MobileResetPasswordDto } from './dto/requests/reset-password-mobile.dto';
import { ResetPasswordResponseDto } from './dto/responses/reset-password';
import { CompleteProfileBodyDto } from './dto/requests/complete-profile.dto';
import { NotificationChannel } from 'src/utils/enums';
import { TunisiesmsOtpProvider } from 'src/common/modules/tunisms/tunisiesms-otp.provider';

/* -------------------------------------------------------------------------- */
/*                             Mobile Auth Service                            */
/* -------------------------------------------------------------------------- */

@Injectable()
export class MobileAuthService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly twilioVerifyService: TwilioVerifyService,
    private readonly jwtHelper: JwtHelper,
    private readonly hashValueHelper: HashValueHelper,
    private readonly configService: ConfigService,
    private readonly tunisiesmsOtpProvider: TunisiesmsOtpProvider,
  ) {}

  /*************************************signUp***********************************/

  /**
   * Signs up a user with the provided signup information.
   * @param signUpBodyDto - Signup request body.
   * @returns A Promise with a SignUpResponseDto containing user information.
   * @throws AppException if the phone number is already used.
   */
  async signUp(signUpBodyDto: SignUpBodyDto): Promise<SignUpResponseDto> {
    const { password, username, phoneNumber, shopName, notificationChannel } =
      signUpBodyDto;

    const existingUser = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
    });
    if (existingUser) {
      throw new AppException(ERRORS.auth.phoneNumberIsAlreadyUsed);
    }

    await this.checkShopAndUsernameUniqueness(shopName, username);

    const hashedPassword = await this.hashValueHelper.hashValue(password);

    if (this.usesTunisiesmsOtpProvider()) {
      const localOtp = await this.prepareLocalOtp();
      await this.tunisiesmsOtpProvider.sendOtp(phoneNumber, localOtp.code, {
        channel: NotificationChannel.SMS,
      });

      const user = await this.databaseService.user.create({
        data: {
          username,
          password: hashedPassword,
          isVerified: false,
          pinCode: localOtp.hash,
          pinExpiresAt: localOtp.expiresAt,
          profile: {
            create: {
              shopName,
              phoneNumber,
              notificationChannel: NotificationChannel.SMS,
            },
          },
        },
        include: { profile: true },
      });

      const verificationToken = this.jwtHelper.generateVerificationToken({
        phoneNumber,
      });

      return {
        verificationToken,
        user: {
          id: user.id,
          username: user.username,
          isVerified: user.isVerified,
          profile: {
            phoneNumber: user.profile?.phoneNumber || '',
            shopName: user.profile?.shopName || '',
          },
        },
      };
    }

    const verificationChannel =
      this.twilioVerifyService.getVerificationChannel(notificationChannel);
    await this.twilioVerifyService.startVerification(
      phoneNumber,
      verificationChannel,
    );

    const profileNotificationChannel =
      verificationChannel === 'whatsapp'
        ? NotificationChannel.WHATSAPP
        : NotificationChannel.SMS;

    const user = await this.databaseService.user.create({
      data: {
        username,
        password: hashedPassword,
        isVerified: false,
        profile: {
          create: {
            shopName,
            phoneNumber,
            notificationChannel: profileNotificationChannel,
          },
        },
      },
      include: { profile: true },
    });

    const verificationToken = this.jwtHelper.generateVerificationToken({
      phoneNumber,
    });

    return {
      verificationToken,
      user: {
        id: user.id,
        username: user.username,
        isVerified: user.isVerified,
        profile: {
          phoneNumber: user.profile?.phoneNumber || '',
          shopName: user.profile?.shopName || '',
        },
      },
    };
  }
  /*************************************completeProfile***********************************/

  /**
   * Completes a user's profile information.
   * @param dto - CompleteProfileBodyDto containing the verification token and profile information.
   * @returns A Promise with a GetMeResponseDto containing the user's profile information.
   * @throws AppException if the verification token is invalid/expired or the user is not found/not verified.
   */
  async completeSignUp(
    completeProfileBodyDto: CompleteProfileBodyDto,
  ): Promise<GetMeResponseDto> {
    const { verificationToken, address, city, postalCode, mapsUrl } =
      completeProfileBodyDto;

    const tokenResult =
      this.jwtHelper.verifyVerificationTokenDetailed(verificationToken);

    let phoneNumber: string;
    if (tokenResult.success) {
      phoneNumber = tokenResult.payload.phoneNumber;
    } else if (tokenResult.isExpired && tokenResult.phoneNumber) {
      phoneNumber = tokenResult.phoneNumber;
    } else {
      throw new AppException(ERRORS.auth.invalidVerificationToken);
    }

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
      include: { user: true },
    });

    if (!profile || !profile.user) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (!profile.user.isVerified) {
      throw new AppException(ERRORS.auth.accountNotVerified);
    }

    const updatedProfile = await this.databaseService.profile.update({
      where: { phoneNumber },
      data: { address, city, postalCode, mapsUrl },
      include: { user: true },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pwd, ...userWithoutPassword } = updatedProfile.user;

    return this.formatUser({
      ...userWithoutPassword,
      profile: updatedProfile,
    });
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
    const tokenResult = this.jwtHelper.verifyVerificationTokenDetailed(
      verifyPinBodyDto.verificationToken,
    );
    if (!tokenResult.success) {
      throw tokenResult.isExpired
        ? new AppException(ERRORS.auth.verificationTokenExpired)
        : new AppException(ERRORS.auth.invalidVerificationToken);
    }

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber: tokenResult.payload.phoneNumber },
      include: { user: true },
    });
    if (!profile) {
      throw new AppException(ERRORS.user.userNotFound);
    }
    if (profile?.user.isVerified) {
      throw new AppException(ERRORS.auth.userAlreadyVerified);
    }

    if (this.usesTunisiesmsOtpProvider()) {
      await this.validateLocalPin(profile.user, verifyPinBodyDto.pin);
    } else {
      await this.validateTwilioPin(
        tokenResult.payload.phoneNumber,
        verifyPinBodyDto.pin,
      );
    }

    await this.databaseService.user.update({
      where: { id: profile.user.id },
      data: { isVerified: true, pinCode: null, pinExpiresAt: null },
    });

    return { pinCodeIsValid: true };
  }
  /* **********************************resendPin***********************************/

  async resendPin(
    resendPinBodyDto: ResendPinBodyDto,
  ): Promise<ResendPinResponseDto> {
    const { verificationToken, flow, notificationChannel } = resendPinBodyDto;

    const tokenResult =
      this.jwtHelper.verifyVerificationTokenDetailed(verificationToken);

    let phoneNumber: string;
    if (tokenResult.success) {
      if (
        !this.usesTunisiesmsOtpProvider() ||
        !this.canResendVerificationToken(tokenResult.payload)
      ) {
        throw new AppException(ERRORS.auth.pinResendTooSoon);
      }

      phoneNumber = tokenResult.payload.phoneNumber;
    } else if (!tokenResult.isExpired) {
      throw new AppException(ERRORS.auth.invalidVerificationToken);
    } else {
      phoneNumber = tokenResult.phoneNumber;
    }

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
      include: { user: true },
    });

    if (!profile) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (flow === 'signup' && profile.user.isVerified) {
      throw new AppException(ERRORS.auth.userAlreadyVerified);
    }
    if (flow === 'forgot-password' && !profile.user.isVerified) {
      throw new AppException(ERRORS.auth.accountNotVerified);
    }

    if (this.usesTunisiesmsOtpProvider()) {
      const localOtp = await this.prepareLocalOtp();
      await this.databaseService.user.update({
        where: { id: profile.user.id },
        data: {
          pinCode: localOtp.hash,
          pinExpiresAt: localOtp.expiresAt,
        },
      });
      await this.tunisiesmsOtpProvider.sendOtp(phoneNumber, localOtp.code, {
        channel: NotificationChannel.SMS,
      });
    } else {
      await this.twilioVerifyService.startVerification(
        phoneNumber,
        this.twilioVerifyService.getVerificationChannel(
          notificationChannel ?? profile.notificationChannel,
        ),
      );
    }

    const newVerificationToken = this.jwtHelper.generateVerificationToken({
      phoneNumber,
    });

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
      user: this.formatUser(user),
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
      user: this.formatUser(user),
    };
  }
  /*************************************signOut***********************************/
  async mobileSignOut(
    refreshToken: string | undefined,
    deviceToken?: string,
  ): Promise<SignOutResponseDto> {
    if (refreshToken) {
      const payload = this.jwtHelper.verifyRefreshToken(refreshToken);
      if (payload) {
        const ops: Promise<unknown>[] = [
          this.databaseService.refreshToken.updateMany({
            where: { userId: payload.sub, isRevoked: false },
            data: { isRevoked: true },
          }),
        ];

        if (deviceToken) {
          ops.push(
            this.databaseService.deviceToken.updateMany({
              where: { userId: payload.sub, token: deviceToken },
              data: { isActive: false },
            }),
          );
        }

        await Promise.all(ops);
      }
    }
    return { refreshTokenIsCleared: true };
  }
  /*************************************forgotPassword***********************************/

  async mobileForgotPassword(
    mobileForgotPasswordDto: MobileForgotPasswordDto,
  ): Promise<MobileForgotPasswordResponseDto> {
    const { phoneNumber } = mobileForgotPasswordDto;

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
      include: { user: true },
    });

    if (!profile) {
      return { pinCodeIsSent: true, verificationToken: '' };
    }

    checkUserStatus(profile.user.accountStatus);

    if (!profile.user.isVerified) {
      throw new AppException(ERRORS.auth.accountNotVerified);
    }

    const verificationToken = this.jwtHelper.generateVerificationToken({
      phoneNumber: mobileForgotPasswordDto.phoneNumber,
    });

    if (this.usesTunisiesmsOtpProvider()) {
      const localOtp = await this.prepareLocalOtp();
      await this.databaseService.user.update({
        where: { id: profile.user.id },
        data: {
          pinCode: localOtp.hash,
          pinExpiresAt: localOtp.expiresAt,
        },
      });
      await this.tunisiesmsOtpProvider.sendOtp(
        mobileForgotPasswordDto.phoneNumber,
        localOtp.code,
        { channel: NotificationChannel.SMS },
      );
    } else {
      await this.twilioVerifyService.startVerification(
        mobileForgotPasswordDto.phoneNumber,
        this.twilioVerifyService.getVerificationChannel(
          mobileForgotPasswordDto.notificationChannel ??
            profile.notificationChannel,
        ),
      );
    }

    return { pinCodeIsSent: true, verificationToken };
  }
  /*************************************verifyResetPin***********************************/

  async mobileVerifyResetPin(
    mobileVerifyResetPinDto: VerifyPinBodyDto,
  ): Promise<{ resetToken: string }> {
    const tokenResult = this.jwtHelper.verifyVerificationTokenDetailed(
      mobileVerifyResetPinDto.verificationToken,
    );
    if (!tokenResult.success) {
      throw tokenResult.isExpired
        ? new AppException(ERRORS.auth.verificationTokenExpired)
        : new AppException(ERRORS.auth.invalidVerificationToken);
    }

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber: tokenResult.payload.phoneNumber },
      include: { user: true },
    });

    if (!profile) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (this.usesTunisiesmsOtpProvider()) {
      await this.validateLocalPin(profile.user, mobileVerifyResetPinDto.pin);
    } else {
      await this.validateTwilioPin(
        tokenResult.payload.phoneNumber,
        mobileVerifyResetPinDto.pin,
      );
    }

    const resetToken = generateRandomHex();
    const tokenHash = hashToken(resetToken);

    await this.databaseService.resetToken.create({
      data: {
        tokenHash,
        userId: profile.user.id,
        expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
      },
    });

    if (this.usesTunisiesmsOtpProvider()) {
      await this.databaseService.user.update({
        where: { id: profile.user.id },
        data: { pinCode: null, pinExpiresAt: null },
      });
    }

    return { resetToken };
  }

  /*************************************resetPassword***********************************/
  async mobileResetPassword(
    mobileResetPasswordDto: MobileResetPasswordDto,
  ): Promise<ResetPasswordResponseDto> {
    const tokenHash = hashToken(mobileResetPasswordDto.resetPasswordToken);

    const resetToken = await this.databaseService.resetToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!resetToken)
      throw new AppException(ERRORS.auth.invalidResetPasswordToken);
    if (resetToken.used)
      throw new AppException(ERRORS.auth.invalidResetCredentials);
    if (resetToken.expiresAt < new Date()) {
      throw new AppException(ERRORS.auth.resetPasswordTokenIsExpired);
    }

    const user = resetToken.user;
    checkUserStatus(user!.accountStatus);

    const hashedPassword = await this.hashValueHelper.hashValue(
      mobileResetPasswordDto.newPassword,
    );

    await this.databaseService.$transaction([
      this.databaseService.user.update({
        where: { id: resetToken.userId },
        data: {
          password: hashedPassword,
          passwordChangedAt: new Date(),
        },
      }),

      this.databaseService.resetToken.update({
        where: { id: resetToken.id },
        data: { used: true },
      }),
      this.databaseService.refreshToken.updateMany({
        where: { userId: resetToken.userId, isRevoked: false },
        data: { isRevoked: true },
      }),
    ]);

    return { passwordIsReset: true };
  }

  /*=============================================================================*/
  /*                              Private methods                                */
  /*=============================================================================*/

  /*******************************validateTwilioPin*******************************/
  private async validateTwilioPin(
    phoneNumber: string,
    pin: string,
  ): Promise<void> {
    const isPinValid = await this.twilioVerifyService.checkVerification(
      phoneNumber,
      pin,
    );

    if (!isPinValid) {
      throw new AppException(ERRORS.auth.invalidPin);
    }
  }

  /*******************************validateLocalPin*******************************/
  private async validateLocalPin(
    user: { pinCode?: string | null; pinExpiresAt?: Date | null },
    pin: string,
  ): Promise<void> {
    if (!user.pinCode || !user.pinExpiresAt) {
      throw new AppException(ERRORS.auth.noPinFound);
    }

    if (user.pinExpiresAt < new Date()) {
      throw new AppException(ERRORS.auth.pinExpired);
    }

    const isPinValid = await bcrypt.compare(pin, user.pinCode);
    if (!isPinValid) {
      throw new AppException(ERRORS.auth.invalidPin);
    }
  }

  /********************************prepareLocalOtp*******************************/
  private async prepareLocalOtp(): Promise<{
    code: string;
    hash: string;
    expiresAt: Date;
  }> {
    const code = this.generateOtpCode();
    return {
      code,
      hash: await this.hashValueHelper.hashValue(code),
      expiresAt: new Date(Date.now() + this.getOtpTtlMs()),
    };
  }

  /********************************generateOtpCode******************************/
  private generateOtpCode(): string {
    const length = this.configService.get<number>('otp.length') ?? 4;
    const safeLength = Math.min(Math.max(length, 4), 10);
    const max = 10 ** safeLength;

    return randomInt(0, max).toString().padStart(safeLength, '0');
  }

  /***********************************getOtpTtlMs*******************************/
  private getOtpTtlMs(): number {
    const ttlMinutes = this.configService.get<number>('otp.ttlMinutes') ?? 5;
    return ttlMinutes * 60 * 1000;
  }

  /*****************************usesTunisiesmsOtpProvider***********************/
  private usesTunisiesmsOtpProvider(): boolean {
    const provider = this.configService.get<string>('otp.provider');
    const normalized = provider?.trim().toLowerCase();
    return normalized === 'tunisiesms' || normalized === 'tunisms';
  }

  /***************************canResendVerificationToken***********************/
  private canResendVerificationToken(payload: {
    phoneNumber: string;
    iat?: number;
  }): boolean {
    if (!payload.iat) {
      return false;
    }

    const cooldownSeconds =
      this.configService.get<number>('otp.resendCooldownSeconds') ?? 60;
    const issuedAtMs = payload.iat * 1000;
    return Date.now() - issuedAtMs >= cooldownSeconds * 1000;
  }
  /*****************************ckeckShopAndUsernameUniqueness***********************/

  private async checkShopAndUsernameUniqueness(
    shopName: string,
    username: string,
  ): Promise<void> {
    const existingProfile = await this.databaseService.profile.findFirst({
      where: {
        OR: [{ shopName }, { user: { username } }],
      },
      include: { user: true },
    });

    if (existingProfile?.shopName === shopName) {
      throw new AppException(ERRORS.auth.shopNameAlreadyExists);
    }
    if (existingProfile?.user.username === username) {
      throw new AppException(ERRORS.auth.usernameAlreadyExists);
    }
  }

  /*************************************formatUser***********************************/
  private formatUser(user: MobileUser) {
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
}
