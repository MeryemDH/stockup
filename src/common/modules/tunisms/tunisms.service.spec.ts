import {
  BadRequestException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { TunisiesmsService } from './tunisms.service';

describe('TunisiesmsService', () => {
  const createService = () => {
    const configService = {
      get: jest.fn((key: string) => {
        const values: Record<string, string> = {
          'tunisms.baseUrl': 'https://api.l2t.io/tn/v0/api/api.aspx',
          'tunisms.apiKey': 'fake/key+/with=special?chars&safe',
          'tunisms.sender': 'StockUp',
        };
        return values[key];
      }),
    };

    return new TunisiesmsService(configService as never);
  };

  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it('builds an encoded URL with safe query params', () => {
    const service = createService();

    const url = service.buildUrl('+21652437592', 'Your code is 1234 & valid');

    expect(url).toContain('fct=sms');
    expect(url).toContain('mobile=21652437592');
    expect(url).toContain('sender=StockUp');
    expect(url).toContain('sms=Your+code+is+1234+%26+valid');
    expect(url).toContain('key=fake%2Fkey%2B%2Fwith%3Dspecial%3Fchars%26safe');
  });

  it('converts Tunisian E.164 phone numbers to provider format', () => {
    const service = createService();

    expect(service.toTunisiesmsMobile('+21652437592')).toBe('21652437592');
    expect(service.toTunisiesmsMobile('21652437592')).toBe('21652437592');
  });

  it('rejects invalid phone formats safely', () => {
    const service = createService();

    expect(() => service.toTunisiesmsMobile('+15551234567')).toThrow(
      BadRequestException,
    );
  });

  it('treats status_code 200 as success', async () => {
    const service = createService();
    jest.spyOn(global, 'fetch').mockResolvedValueOnce({
      text: jest.fn().mockResolvedValueOnce(`
        <response><status>
          <status_code>200</status_code>
          <status_msg>ok</status_msg>
          <message_id>XXXX</message_id>
        </status></response>
      `),
    } as never);

    await expect(service.sendSms('+21652437592', 'Code 1234')).resolves.toEqual(
      {
        messageId: 'XXXX',
      },
    );
  });

  it.each(['402', '420', '442'])(
    'maps provider status_code %s to a safe delivery failure',
    async (statusCode) => {
      const service = createService();
      jest.spyOn(global, 'fetch').mockResolvedValueOnce({
        text: jest.fn().mockResolvedValueOnce(`
          <response><status>
            <status_code>${statusCode}</status_code>
            <status_msg>provider failure</status_msg>
          </status></response>
        `),
      } as never);

      await expect(
        service.sendSms('+21652437592', 'Code 1234'),
      ).rejects.toBeInstanceOf(ServiceUnavailableException);
    },
  );
});
