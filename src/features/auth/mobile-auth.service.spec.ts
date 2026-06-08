jest.mock('uuid', () => ({
  v4: jest.fn(() => 'test-uuid'),
}));

import { ServiceUnavailableException } from '@nestjs/common';
import { MobileAuthService } from './mobile-auth.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { AccountStatus, NotificationChannel } from 'src/utils/enums';

describe('MobileAuthService Twilio Verify OTP flow', () => {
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

  const createService = () => {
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

    const service = new MobileAuthService(
      databaseService as never,
      twilioVerifyService as never,
      jwtHelper as never,
      hashValueHelper as never,
    );

    return { service, databaseService, twilioVerifyService, jwtHelper };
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

  it('sign-up respects WHATSAPP notification channel', async () => {
    const { service, databaseService, twilioVerifyService } = createService();
    databaseService.profile.findUnique.mockResolvedValueOnce(null);
    databaseService.profile.findFirst.mockResolvedValueOnce(null);
    twilioVerifyService.getVerificationChannel.mockReturnValueOnce('whatsapp');
    databaseService.user.create.mockResolvedValueOnce({
      id: 'user-1',
      username: 'stockup-user',
      isVerified: false,
      profile: {
        phoneNumber,
        shopName: 'StockUp Shop',
        notificationChannel: NotificationChannel.WHATSAPP,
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
      NotificationChannel.WHATSAPP,
    );
    expect(twilioVerifyService.startVerification).toHaveBeenCalledWith(
      phoneNumber,
      'whatsapp',
    );
    expect(databaseService.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          profile: {
            create: expect.objectContaining({
              notificationChannel: NotificationChannel.WHATSAPP,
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

  it('resend-pin starts a new Twilio Verify challenge using the requested channel', async () => {
    const { service, databaseService, twilioVerifyService, jwtHelper } =
      createService();
    jwtHelper.verifyVerificationTokenDetailed.mockReturnValueOnce({
      success: false,
      isExpired: true,
      phoneNumber,
    });
    databaseService.profile.findUnique.mockResolvedValueOnce(profile);
    twilioVerifyService.getVerificationChannel.mockReturnValueOnce('whatsapp');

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
      NotificationChannel.WHATSAPP,
    );
    expect(twilioVerifyService.startVerification).toHaveBeenCalledWith(
      phoneNumber,
      'whatsapp',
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
        notificationChannel: NotificationChannel.SMS,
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
});
