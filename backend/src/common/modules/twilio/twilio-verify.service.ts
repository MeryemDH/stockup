/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import TwilioSDK from 'twilio';
import { NotificationChannel } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                            Twilio Verify Service                           */
/* -------------------------------------------------------------------------- */

export type TwilioVerifyChannel = 'sms' | 'whatsapp';

@Injectable()
export class TwilioVerifyService {
  private readonly logger = new Logger(TwilioVerifyService.name);
  private readonly client: ReturnType<typeof TwilioSDK> | null;

  constructor(private readonly configService: ConfigService) {
    const accountSid = this.configService.get<string>('twilio.accountSid');
    const authToken = this.configService.get<string>('twilio.authToken');

    this.client =
      accountSid && authToken ? TwilioSDK(accountSid, authToken) : null;

    if (!this.client) {
      this.logger.warn('Twilio Verify client is not configured');
    }
  }

  getVerificationChannel(
    notificationChannel?: NotificationChannel | string | null,
  ): TwilioVerifyChannel {
    const configuredDefault = this.configService.get<string>(
      'twilio.verifyDefaultChannel',
    );
    const channel = notificationChannel ?? configuredDefault;

    if (!channel) {
      throw new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      );
    }

    const normalized = channel.toString().trim().toLowerCase();
    if (normalized === 'sms') return 'sms';
    if (normalized === 'whatsapp') return 'whatsapp';

    throw new BadRequestException('Unsupported OTP delivery channel');
  }

  getProfileNotificationChannel(
    notificationChannel?: NotificationChannel | string | null,
  ): NotificationChannel {
    return this.getVerificationChannel(notificationChannel) === 'whatsapp'
      ? NotificationChannel.WHATSAPP
      : NotificationChannel.SMS;
  }

  async startVerification(
    to: string,
    channel: TwilioVerifyChannel,
  ): Promise<void> {
    this.assertE164PhoneNumber(to);

    try {
      const client = this.getClient();
      const serviceSid = this.getVerifyServiceSid();

      this.logger.log(`Twilio Verify start requested: channel=${channel}`);

      await client.verify.v2.services(serviceSid).verifications.create({
        to,
        channel,
      });
    } catch (error) {
      this.logger.warn(
        `Twilio Verify start failed: channel=${channel} status=${this.getStatusCode(error)}`,
      );
      throw new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      );
    }
  }

  async checkVerification(to: string, code: string): Promise<boolean> {
    this.assertE164PhoneNumber(to);

    try {
      const client = this.getClient();
      const serviceSid = this.getVerifyServiceSid();

      const result = await client.verify.v2
        .services(serviceSid)
        .verificationChecks.create({
          to,
          code,
        });

      return result.status === 'approved';
    } catch (error) {
      this.logger.warn(
        `Twilio Verify check failed: status=${this.getStatusCode(error)}`,
      );
      return false;
    }
  }

  private getClient(): ReturnType<typeof TwilioSDK> {
    if (!this.client) {
      throw new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      );
    }

    return this.client;
  }

  private getVerifyServiceSid(): string {
    const serviceSid = this.configService.get<string>(
      'twilio.verifyServiceSid',
    );

    if (!serviceSid) {
      throw new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      );
    }

    return serviceSid;
  }

  private assertE164PhoneNumber(phoneNumber: string): void {
    if (!/^\+\d{8,15}$/.test(phoneNumber)) {
      throw new BadRequestException('Phone number must be in E.164 format');
    }
  }

  private getStatusCode(error: unknown): string {
    if (typeof error !== 'object' || error === null) {
      return 'unknown';
    }

    const maybeStatus = error as { status?: unknown; statusCode?: unknown };
    return String(maybeStatus.status ?? maybeStatus.statusCode ?? 'unknown');
  }
}
