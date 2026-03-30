// src/common/modules/twilio/twilio.service.ts

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import TwilioSDK from 'twilio';

@Injectable()
export class TwilioService {
  private readonly logger = new Logger(TwilioService.name);
  private readonly client: TwilioSDK.Twilio;

  constructor(private readonly configService: ConfigService) {
    const accountSid =
      this.configService.getOrThrow<string>('twilio.accountSid');
    const authToken = this.configService.getOrThrow<string>('twilio.authToken');

    this.logger.log(`AccountSID: ${accountSid?.slice(0, 10)}...`);

    this.client = TwilioSDK(accountSid, authToken);
    this.logger.log('Twilio client initialized');
  }

  /**
   * Sends an SMS message.
   */
  async sendSms(to: string, message: string): Promise<void> {
    try {
      await this.client.messages.create({
        body: message,
        from: this.configService.getOrThrow<string>('twilio.phoneNumber'),
        to,
      });
      this.logger.log(`[SMS] Sent successfully → ${to}`);
    } catch (error) {
      this.logger.error(`[SMS] Failed → ${to}`, error);
      throw new Error(`SMS delivery failed: ${error}`);
    }
  }

  /**
   * Sends a WhatsApp message.
   * Twilio requires "whatsapp:" prefix on both from/to.
   */
  async sendWhatsApp(to: string, message: string): Promise<void> {
    try {
      await this.client.messages.create({
        body: message,
        from: `whatsapp:${this.configService.getOrThrow<string>('twilio.whatsappNumber')}`,
        to: `whatsapp:${to}`,
      });
      this.logger.log(`[WhatsApp] Sent successfully → ${to}`);
    } catch (error) {
      this.logger.error(`[WhatsApp] Failed → ${to}`, error);
      throw new Error(`WhatsApp delivery failed: ${error}`);
    }
  }

  /**
   * Generic dispatcher — routes to SMS or WhatsApp based on channel.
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
