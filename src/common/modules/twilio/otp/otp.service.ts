/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { TwilioService } from '../twilio.service';
import { PIN_CODE_EXPIRY_MINUTES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                                  OTP Service                               */
/* -------------------------------------------------------------------------- */
@Injectable()
export class OtpService {
  private readonly logger = new Logger(OtpService.name);

  constructor(private readonly twilioService: TwilioService) {}

  /**
   * Formats and sends an OTP via the user's preferred channel.
   * Called by MobileAuthService after generating and hashing the PIN.
   *
   * @param phoneNumber - E.164 format (+21612345678)
   * @param otp         - Plain text OTP (generated before hashing)
   * @param channel     - 'SMS' | 'WHATSAPP' from profile.notificationChannel
   */
  async sendOtp(
    phoneNumber: string,
    otp: string,
    channel: 'SMS' | 'WHATSAPP',
  ): Promise<void> {
    const message = this.formatOtpMessage(otp);
    await this.twilioService.sendMessage(channel, phoneNumber, message);
    this.logger.log(
      `OTP dispatched via ${channel} → ${phoneNumber} \n ${message}`,
    );
  }

  /**
   * Formats a plain text OTP into a user-friendly message
   * to be sent via SMS or WhatsApp.
   *
   * @param otp - Plain text OTP (generated before hashing)
   * @returns A formatted string containing the OTP, expiration time, and security guidelines.
   */
  private formatOtpMessage(otp: string): string {
    return [
      `Your StockUp verification code is: ${otp}`,
      `This code expires in ${PIN_CODE_EXPIRY_MINUTES} minutes.`,
      `Never share this code with anyone.`,
    ].join('\n');
  }
}
