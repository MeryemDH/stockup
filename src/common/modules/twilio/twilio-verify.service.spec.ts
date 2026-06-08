import {
  BadRequestException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { TwilioVerifyService } from './twilio-verify.service';
import { NotificationChannel } from 'src/utils/enums';

const mockCreateVerification = jest.fn();
const mockCreateVerificationCheck = jest.fn();
const mockServices = jest.fn(() => ({
  verifications: {
    create: mockCreateVerification,
  },
  verificationChecks: {
    create: mockCreateVerificationCheck,
  },
}));

jest.mock('twilio', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    verify: {
      v2: {
        services: mockServices,
      },
    },
  })),
}));

describe('TwilioVerifyService', () => {
  const createService = (values: Record<string, string | undefined>) => {
    return new TwilioVerifyService({
      get: jest.fn((key: string) => values[key]),
    } as never);
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('maps SMS and WHATSAPP notification channels to Twilio Verify channels', () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'sms',
    });

    expect(service.getVerificationChannel(NotificationChannel.SMS)).toBe('sms');
    expect(service.getVerificationChannel(NotificationChannel.WHATSAPP)).toBe(
      'whatsapp',
    );
  });

  it('uses the configured default channel when no channel is provided', () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'whatsapp',
    });

    expect(service.getVerificationChannel()).toBe('whatsapp');
    expect(service.getProfileNotificationChannel()).toBe(
      NotificationChannel.WHATSAPP,
    );
  });

  it('starts a Twilio Verify challenge without logging or passing local PINs', async () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'sms',
    });

    await service.startVerification('+21612345678', 'sms');

    expect(mockServices).toHaveBeenCalledWith('VA123');
    expect(mockCreateVerification).toHaveBeenCalledWith({
      to: '+21612345678',
      channel: 'sms',
    });
  });

  it('returns true only when Twilio Verify approves the code', async () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'sms',
    });
    mockCreateVerificationCheck.mockResolvedValueOnce({ status: 'approved' });
    mockCreateVerificationCheck.mockResolvedValueOnce({ status: 'pending' });

    await expect(
      service.checkVerification('+21612345678', '123456'),
    ).resolves.toBe(true);
    await expect(
      service.checkVerification('+21612345678', '999999'),
    ).resolves.toBe(false);
  });

  it('returns false when Twilio Verify check fails', async () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'sms',
    });
    mockCreateVerificationCheck.mockRejectedValueOnce({ status: 503 });

    await expect(
      service.checkVerification('+21612345678', '123456'),
    ).resolves.toBe(false);
  });

  it('throws a safe unavailable error when starting verification fails', async () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'sms',
    });
    mockCreateVerification.mockRejectedValueOnce({ status: 503 });

    await expect(
      service.startVerification('+21612345678', 'sms'),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
  });

  it('rejects unsupported channels and non-E.164 phone numbers', async () => {
    const service = createService({
      'twilio.accountSid': 'AC123',
      'twilio.authToken': 'auth-token',
      'twilio.verifyServiceSid': 'VA123',
      'twilio.verifyDefaultChannel': 'sms',
    });

    expect(() => service.getVerificationChannel('email')).toThrow(
      BadRequestException,
    );
    await expect(service.startVerification('12345678', 'sms')).rejects.toThrow(
      BadRequestException,
    );
  });
});
