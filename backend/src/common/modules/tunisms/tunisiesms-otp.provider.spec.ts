import { TunisiesmsOtpProvider } from './tunisiesms-otp.provider';

describe('TunisiesmsOtpProvider', () => {
  it('formats OTP messages in French using the configured TTL', async () => {
    const tunisiesmsService = {
      sendSms: jest.fn(),
    };
    const configService = {
      get: jest.fn((key: string) => (key === 'otp.ttlMinutes' ? 5 : undefined)),
    };
    const provider = new TunisiesmsOtpProvider(
      tunisiesmsService as never,
      configService as never,
    );

    await provider.sendOtp('+21652437592', '1234');

    const message = tunisiesmsService.sendSms.mock.calls[0][1];
    expect(message).toBe(
      'Votre code StockUp est 1234. Il expire dans 5 minutes.',
    );
    expect(message.length).toBeLessThanOrEqual(160);
  });
});
