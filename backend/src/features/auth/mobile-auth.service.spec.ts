jest.mock('uuid', () => ({
  v4: jest.fn(() => 'test-uuid'),
}));
jest.mock('bcryptjs', () => ({
  compare: jest.fn(),
}));

import { ServiceUnavailableException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { MobileAuthService } from './mobile-auth.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { AccountStatus, NotificationChannel } from 'src/utils/enums';

describe('MobileAuthService OTP flows', () => {
  const phoneNumber = '+21612345678';
  const profile = {
    id: 'profile-1',
    phoneNumber,
    shopName: 'StockUp Shop',
    notificationChannel: NotificationChannel.SMS,
    user: {
      id: 'user-1',
      username: 'stockup-user',
      isVerified: false,
      accountStatus: AccountStatus.ACTIVE,
    },
  };

  const createService = (options?: { otpProvider?: string }) => {
    const databaseService = {
      profile: {
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        update: jest.fn(),
      },
      user: {
        create: jest.fn(),
        update: jest.fn(),
      },
      resetToken: {
        create: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
      },
      refreshToken: {
        create: jest.fn(),
        update: jest.fn(),
        updateMany: jest.fn(),
      },
      $transaction: jest.fn(),
    };
    const twilioVerifyService = {
      getProfileNotificationChannel: jest.fn(() => NotificationChannel.SMS),
      getVerificationChannel: jest.fn(() => 'sms'),
      startVerification: jest.fn(),
      checkVerification: jest.fn(),
    };
    const jwtHelper = {
      generateVerificationToken: jest.fn(() => 'verification-token'),
      verifyVerificationTokenDetailed: jest.fn(),
      generateAccessToken: jest.fn(),
      generateRefreshToken: jest.fn(),
      verifyRefreshToken: jest.fn(),
    };
    const hashValueHelper = {
      hashValue: jest.fn(async (value: string) => `hashed-${value}`),
    };
    const configService = {
      get: jest.fn((key: string) => {
        const values: Record<string, string | number> = {
          'otp.provider': options?.otpProvider ?? 'twilio-verify',
          'otp.length': 4,
          'otp.ttlMinutes': 5,
        };
        return values[key];
      }),
    };
    const tunisiesmsOtpProvider = {
      sendOtp: jest.fn(),
    };

    const service = new MobileAuthService(
      databaseService as never,
      twilioVerifyService as never,
      jwtHelper as never,
      hashValueHelper as never,
      configService as never,
      tunisiesmsOtpProvider as never,
    );

    return {
      service,
      databaseService,
      twilioVerifyService,
      jwtHelper,
      hashValueHelper,
      tunisiesmsOtpProvider,
      configService,
    };
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('sign-up creates an unverified user and starts Twilio Verify', async () => {
    const { service, databaseService, twilioVerifyService, jwtHelper } =
      createService();
    databaseService.profile.findUnique.mockResolvedValueOnce(null);
    databaseService.profile.findFirst.mockResolvedValueOnce(null);
    databaseService.user.create.mockResolvedValueOnce({
      id: 'user-1',
      username: 'stockup-user',
      isVerified: false,
      profile: {
        phoneNumber,
        shopName: 'StockUp Shop',
        notificationChannel: NotificationChannel.SMS,
      },
    });

    const result = await service.signUp({
      username: 'stockup-user',
      shopName: 'StockUp Shop',
      phoneNumber,
      password: 'P@ssw0rd!',
      notificationChannel: NotificationChannel.SMS,
    });

    expect(jwtHelper.generateVerificationToken).toHaveBeenCalledWith({
      phoneNumber,
    });
    expect(databaseService.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.not.objectContaining({
          pinCode: expect.anything(),
          pinExpiresAt: expect.anything(),
        }),
      }),
    );
    expect(twilioVerifyService.startVerification).toHaveBeenCalledWith(
      phoneNumber,
      'sms',
    );
    expect(
      twilioVerifyService.startVerification.mock.invocationCallOrder[0],
    ).toBeLessThan(databaseService.user.create.mock.invocationCallOrder[0]);
    expect(result).toMatchObject({
      verificationToken: 'verification-token',
      user: {
        id: 'user-1',
        isVerified: false,
      },
    });
  });

  it('sign-up ignores WHATSAPP notification channel and uses SMS OTP', async () => {
    const { service, databaseService, twilioVerifyService } = createService();
    databaseService.profile.findUnique.mockResolvedValueOnce(null);
    databaseService.profile.findFirst.mockResolvedValueOnce(null);
    databaseService.user.create.mockResolvedValueOnce({
      id: 'user-1',
      username: 'stockup-user',
      isVerified: false,
      profile: {
        phoneNumber,
        shopName: 'StockUp Shop',
        notificationChannel: NotificationChannel.SMS,
      },
    });

    await service.signUp({
      username: 'stockup-user',
      shopName: 'StockUp Shop',
      phoneNumber,
      password: 'P@ssw0rd!',
      notificationChannel: NotificationChannel.WHATSAPP,
    });

    expect(twilioVerifyService.getVerificationChannel).toHaveBeenCalledWith(
      NotificationChannel.SMS,
    );
    expect(twilioVerifyService.startVerification).toHaveBeenCalledWith(
      phoneNumber,
      'sms',
    );
    expect(databaseService.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          profile: {
            create: expect.objectContaining({
              notificationChannel: NotificationChannel.SMS,
            }),
          },
        }),
      }),
    );
  });

  it('verify-pin approves only Twilio-approved codes', async () => {
    const { service, databaseService, twilioVerifyService, jwtHelper } =
      createService();
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(profile);
    twilioVerifyService.checkVerification.mockResolvedValueOnce(true);

    await expect(
      service.verifyPin({
        verificationToken: 'verification-token',
        pin: '1234',
      }),
    ).resolves.toEqual({ pinCodeIsValid: true });

    expect(twilioVerifyService.checkVerification).toHaveBeenCalledWith(
      phoneNumber,
      '1234',
    );
    expect(databaseService.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: { isVerified: true, pinCode: null, pinExpiresAt: null },
    });
  });

  it('verify-pin rejects failed Twilio checks with the existing invalid PIN error', async () => {
    const { service, databaseService, twilioVerifyService, jwtHelper } =
      createService();
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(profile);
    twilioVerifyService.checkVerification.mockResolvedValueOnce(false);

    await expect(
      service.verifyPin({
        verificationToken: 'verification-token',
        pin: '0000',
      }),
    ).rejects.toBeInstanceOf(AppException);
  });

  it('resend-pin starts a new SMS Twilio Verify challenge even when WHATSAPP is requested', async () => {
    const { service, databaseService, twilioVerifyService, jwtHelper } =
      createService();
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: false,
      isExpired: true,
      phoneNumber,
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(profile);

    await expect(
      service.resendPin({
        verificationToken: 'expired-token',
        flow: 'signup',
        notificationChannel: NotificationChannel.WHATSAPP,
      }),
    ).resolves.toEqual({
      pinCodeIsSent: true,
      verificationToken: 'verification-token',
    });

    expect(twilioVerifyService.getVerificationChannel).toHaveBeenCalledWith(
      NotificationChannel.SMS,
    );
    expect(twilioVerifyService.startVerification).toHaveBeenCalledWith(
      phoneNumber,
      'sms',
    );
    expect(databaseService.user.update).not.toHaveBeenCalled();
  });

  it('forgot-password starts Twilio Verify and keeps the existing response shape', async () => {
    const { service, databaseService, twilioVerifyService } = createService();
    databaseService.profile.findUnique.mockResolvedValueOnce({
      ...profile,
      user: { ...profile.user, isVerified: true },
    });
    twilioVerifyService.getVerificationChannel.mockReturnValueOnce('sms');

    await expect(
      service.mobileForgotPassword({
        phoneNumber,
        notificationChannel: NotificationChannel.WHATSAPP,
      }),
    ).resolves.toEqual({
      pinCodeIsSent: true,
      verificationToken: 'verification-token',
    });

    expect(twilioVerifyService.startVerification).toHaveBeenCalledWith(
      phoneNumber,
      'sms',
    );
    expect(databaseService.user.update).not.toHaveBeenCalled();
  });

  it('verify-reset-pin checks Twilio Verify before issuing a reset token', async () => {
    const { service, databaseService, twilioVerifyService, jwtHelper } =
      createService();
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(profile);
    twilioVerifyService.checkVerification.mockResolvedValueOnce(true);
    databaseService.resetToken.create.mockResolvedValueOnce({});

    const result = await service.mobileVerifyResetPin({
      verificationToken: 'verification-token',
      pin: '1234',
    });

    expect(result.resetToken).toEqual(expect.any(String));
    expect(twilioVerifyService.checkVerification).toHaveBeenCalledWith(
      phoneNumber,
      '1234',
    );
    expect(databaseService.resetToken.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        userId: 'user-1',
        tokenHash: expect.any(String),
        expiresAt: expect.any(Date),
      }),
    });
  });

  it('propagates safe Twilio delivery failures during sign-up', async () => {
    const { service, databaseService, twilioVerifyService } = createService();
    databaseService.profile.findUnique.mockResolvedValueOnce(null);
    databaseService.profile.findFirst.mockResolvedValueOnce(null);
    twilioVerifyService.startVerification.mockRejectedValueOnce(
      new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      ),
    );

    await expect(
      service.signUp({
        username: 'stockup-user',
        shopName: 'StockUp Shop',
        phoneNumber,
        password: 'P@ssw0rd!',
        notificationChannel: NotificationChannel.SMS,
      }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(databaseService.user.create).not.toHaveBeenCalled();
  });

  it('sign-up with TuniSMS stores a hashed local OTP and sends SMS', async () => {
    const {
      service,
      databaseService,
      tunisiesmsOtpProvider,
      jwtHelper,
      twilioVerifyService,
    } = createService({ otpProvider: 'tunisiesms' });
    databaseService.profile.findUnique.mockResolvedValueOnce(null);
    databaseService.profile.findFirst.mockResolvedValueOnce(null);
    databaseService.user.create.mockResolvedValueOnce({
      id: 'user-1',
      username: 'stockup-user',
      isVerified: false,
      profile: {
        phoneNumber,
        shopName: 'StockUp Shop',
        notificationChannel: NotificationChannel.SMS,
      },
    });

    await expect(
      service.signUp({
        username: 'stockup-user',
        shopName: 'StockUp Shop',
        phoneNumber,
        password: 'P@ssw0rd!',
        notificationChannel: NotificationChannel.WHATSAPP,
      }),
    ).resolves.toMatchObject({
      verificationToken: 'verification-token',
      user: { id: 'user-1', isVerified: false },
    });

    const sentCode = tunisiesmsOtpProvider.sendOtp.mock.calls[0][1];
    expect(sentCode).toMatch(/^\d{4}$/);
    expect(tunisiesmsOtpProvider.sendOtp).toHaveBeenCalledWith(
      phoneNumber,
      sentCode,
    );
    expect(
      tunisiesmsOtpProvider.sendOtp.mock.invocationCallOrder[0],
    ).toBeLessThan(databaseService.user.create.mock.invocationCallOrder[0]);
    expect(databaseService.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          pinCode: `hashed-${sentCode}`,
          pinExpiresAt: expect.any(Date),
          profile: {
            create: expect.objectContaining({
              notificationChannel: NotificationChannel.SMS,
            }),
          },
        }),
      }),
    );
    expect(jwtHelper.generateVerificationToken).toHaveBeenCalledWith({
      phoneNumber,
    });
    expect(twilioVerifyService.getVerificationChannel).not.toHaveBeenCalled();
    expect(twilioVerifyService.startVerification).not.toHaveBeenCalled();
  });

  it.each([
    ['missing notificationChannel', undefined],
    ['notificationChannel=SMS', NotificationChannel.SMS],
    ['notificationChannel=WHATSAPP', NotificationChannel.WHATSAPP],
  ])(
    'sign-up with TuniSMS sends SMS and stores profile SMS when %s',
    async (_caseName, notificationChannel) => {
      const { service, databaseService, tunisiesmsOtpProvider } = createService(
        {
          otpProvider: 'tunisiesms',
        },
      );
      databaseService.profile.findUnique.mockResolvedValueOnce(null);
      databaseService.profile.findFirst.mockResolvedValueOnce(null);
      databaseService.user.create.mockResolvedValueOnce({
        id: 'user-1',
        username: 'stockup-user',
        isVerified: false,
        profile: {
          phoneNumber,
          shopName: 'StockUp Shop',
          notificationChannel: NotificationChannel.SMS,
        },
      });

      await service.signUp({
        username: 'stockup-user',
        shopName: 'StockUp Shop',
        phoneNumber,
        password: 'P@ssw0rd!',
        notificationChannel,
      });

      expect(tunisiesmsOtpProvider.sendOtp).toHaveBeenCalledWith(
        phoneNumber,
        expect.stringMatching(/^\d{4}$/),
      );
      expect(databaseService.user.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            profile: {
              create: expect.objectContaining({
                notificationChannel: NotificationChannel.SMS,
              }),
            },
          }),
        }),
      );
    },
  );

  it('sign-up with TuniSMS does not create an unverified user if SMS delivery fails', async () => {
    const { service, databaseService, tunisiesmsOtpProvider } = createService({
      otpProvider: 'tunisiesms',
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(null);
    databaseService.profile.findFirst.mockResolvedValueOnce(null);
    tunisiesmsOtpProvider.sendOtp.mockRejectedValueOnce(
      new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      ),
    );

    await expect(
      service.signUp({
        username: 'stockup-user',
        shopName: 'StockUp Shop',
        phoneNumber,
        password: 'P@ssw0rd!',
        notificationChannel: NotificationChannel.SMS,
      }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(databaseService.user.create).not.toHaveBeenCalled();
  });

  it('verify-pin with TuniSMS validates the hashed local OTP and clears it', async () => {
    const { service, databaseService, jwtHelper } = createService({
      otpProvider: 'tunisiesms',
    });
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce({
      ...profile,
      user: {
        ...profile.user,
        pinCode: 'hashed-1234',
        pinExpiresAt: new Date(Date.now() + 60_000),
      },
    });
    (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

    await expect(
      service.verifyPin({
        verificationToken: 'verification-token',
        pin: '1234',
      }),
    ).resolves.toEqual({ pinCodeIsValid: true });

    expect(bcrypt.compare).toHaveBeenCalledWith('1234', 'hashed-1234');
    expect(databaseService.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: { isVerified: true, pinCode: null, pinExpiresAt: null },
    });
  });

  it('verify-pin with TuniSMS rejects an expired PIN', async () => {
    const { service, databaseService, jwtHelper } = createService({
      otpProvider: 'tunisiesms',
    });
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce({
      ...profile,
      user: {
        ...profile.user,
        pinCode: 'hashed-1234',
        pinExpiresAt: new Date(Date.now() - 60_000),
      },
    });

    await expect(
      service.verifyPin({
        verificationToken: 'verification-token',
        pin: '1234',
      }),
    ).rejects.toBeInstanceOf(AppException);
    expect(bcrypt.compare).not.toHaveBeenCalled();
  });

  it('verify-pin with TuniSMS rejects a wrong PIN', async () => {
    const { service, databaseService, jwtHelper } = createService({
      otpProvider: 'tunisiesms',
    });
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce({
      ...profile,
      user: {
        ...profile.user,
        pinCode: 'hashed-1234',
        pinExpiresAt: new Date(Date.now() + 60_000),
      },
    });
    (bcrypt.compare as jest.Mock).mockResolvedValueOnce(false);

    await expect(
      service.verifyPin({
        verificationToken: 'verification-token',
        pin: '0000',
      }),
    ).rejects.toBeInstanceOf(AppException);
  });

  it('resend-pin with TuniSMS generates, sends, and stores a new OTP', async () => {
    const { service, databaseService, jwtHelper, tunisiesmsOtpProvider } =
      createService({ otpProvider: 'tunisiesms' });
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: false,
      isExpired: true,
      phoneNumber,
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(profile);

    await expect(
      service.resendPin({
        verificationToken: 'expired-token',
        flow: 'signup',
        notificationChannel: NotificationChannel.WHATSAPP,
      }),
    ).resolves.toEqual({
      pinCodeIsSent: true,
      verificationToken: 'verification-token',
    });

    const sentCode = tunisiesmsOtpProvider.sendOtp.mock.calls[0][1];
    expect(sentCode).toMatch(/^\d{4}$/);
    expect(tunisiesmsOtpProvider.sendOtp).toHaveBeenCalledWith(
      phoneNumber,
      sentCode,
    );
    expect(databaseService.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: {
        pinCode: `hashed-${sentCode}`,
        pinExpiresAt: expect.any(Date),
      },
    });
  });

  it('forgot-password with TuniSMS sends and stores a local OTP', async () => {
    const { service, databaseService, tunisiesmsOtpProvider } = createService({
      otpProvider: 'tunisiesms',
    });
    databaseService.profile.findUnique.mockResolvedValueOnce({
      ...profile,
      user: { ...profile.user, isVerified: true },
    });

    await expect(
      service.mobileForgotPassword({
        phoneNumber,
        notificationChannel: NotificationChannel.SMS,
      }),
    ).resolves.toEqual({
      pinCodeIsSent: true,
      verificationToken: 'verification-token',
    });

    const sentCode = tunisiesmsOtpProvider.sendOtp.mock.calls[0][1];
    expect(tunisiesmsOtpProvider.sendOtp).toHaveBeenCalledWith(
      phoneNumber,
      sentCode,
    );
    expect(databaseService.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: {
        pinCode: `hashed-${sentCode}`,
        pinExpiresAt: expect.any(Date),
      },
    });
  });

  it('verify-reset-pin with TuniSMS validates local OTP, clears it, and creates a reset token', async () => {
    const { service, databaseService, jwtHelper } = createService({
      otpProvider: 'tunisiesms',
    });
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: true,
      payload: { phoneNumber },
    });
    databaseService.profile.findUnique.mockResolvedValueOnce({
      ...profile,
      user: {
        ...profile.user,
        isVerified: true,
        pinCode: 'hashed-1234',
        pinExpiresAt: new Date(Date.now() + 60_000),
      },
    });
    databaseService.resetToken.create.mockResolvedValueOnce({});
    (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

    await expect(
      service.mobileVerifyResetPin({
        verificationToken: 'verification-token',
        pin: '1234',
      }),
    ).resolves.toEqual({ resetToken: expect.any(String) });

    expect(databaseService.resetToken.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        userId: 'user-1',
        tokenHash: expect.any(String),
        expiresAt: expect.any(Date),
      }),
    });
    expect(databaseService.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: { pinCode: null, pinExpiresAt: null },
    });
  });
});
