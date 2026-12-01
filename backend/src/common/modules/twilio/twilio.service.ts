/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import TwilioSDK from 'twilio';

/* -------------------------------------------------------------------------- */
/*                                  Twilio Service                            */
/* -------------------------------------------------------------------------- */
@Injectable()
export class TwilioService {
  private readonly logger = new Logger(TwilioService.name);
  private readonly client: TwilioSDK.Twilio | null = null;

  constructor(private readonly configService: ConfigService) {
    const accountSid = this.configService.get<string>('twilio.accountSid');
    const authToken = this.configService.get<string>('twilio.authToken');

    if (accountSid && authToken) {
      this.client = TwilioSDK(accountSid, authToken);
      this.logger.log('Twilio client initialized');
    } else {
      this.logger.warn(
        'Twilio credentials not configured — messages will be simulated',
      );
    }
  }

  private get messagingServiceSid(): string | undefined {
    return this.configService.get<string>('twilio.messagingServiceSid');
  }

  async sendSms(to: string, message: string): Promise<void> {
    if (!this.client) {
      this.logger.debug(`[SMS][SIMULATED] → ${to}: ${message}`);
      return;
    }
    try {
      const messagingServiceSid = this.messagingServiceSid;
      await this.client.messages.create(
        messagingServiceSid
          ? { body: message, messagingServiceSid, to }
          : {
              body: message,
              from: this.configService.getOrThrow<string>('twilio.phoneNumber'),
              to,
            },
      );
      this.logger.log(`[SMS] Sent successfully → ${to}`);
    } catch (error) {
      this.logger.error(`[SMS] Failed → ${to}`, error);
      throw new Error(`SMS delivery failed: ${error}`);
    }
  }

  async sendWhatsApp(to: string, message: string): Promise<void> {
    if (!this.client) {
      this.logger.debug(`[WhatsApp][SIMULATED] → ${to}: ${message}`);
      return;
    }
    try {
      const messagingServiceSid = this.messagingServiceSid;
      await this.client.messages.create(
        messagingServiceSid
          ? { body: message, messagingServiceSid, to: `whatsapp:${to}` }
          : {
              body: message,
              from: `whatsapp:${this.configService.getOrThrow<string>('twilio.whatsappNumber')}`,
              to: `whatsapp:${to}`,
            },
      );
      this.logger.log(`[WhatsApp] Sent successfully → ${to}`);
    } catch (error) {
      this.logger.error(`[WhatsApp] Failed → ${to}`, error);
      throw new Error(`WhatsApp delivery failed: ${error}`);
    }
  }

  /**
   * Sends a message to a user via the specified channel.
   * @param channel - The channel to use: SMS or WHATSAPP.
   * @param to - The user's phone number.
   * @param message - The message to be sent.
   * @returns A Promise that resolves when the message is sent successfully.
   * @throws Error if the message delivery fails.
   */
  async sendMessage(
    channel: 'SMS' | 'WHATSAPP',
    to: string,
    message: string,
  ): Promise<void> {
    if (channel === 'WHATSAPP') {
      await this.sendWhatsApp(to, message);
    } else {
      await this.sendSms(to, message);
    }
  }
}
