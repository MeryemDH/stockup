/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  OtpDeliveryContext,
  OtpDeliveryProvider,
} from 'src/common/modules/otp/otp-delivery-provider.interface';
import { TunisiesmsService } from './tunisms.service';

/* -------------------------------------------------------------------------- */
/*                         TuniSMS OTP Delivery Provider                      */
/* -------------------------------------------------------------------------- */

@Injectable()
export class TunisiesmsOtpProvider implements OtpDeliveryProvider {
  constructor(
    private readonly tunisiesmsService: TunisiesmsService,
    private readonly configService: ConfigService,
  ) {}

  async sendOtp(
    phoneNumber: string,
    code: string,
    _context?: OtpDeliveryContext,
  ): Promise<void> {
    await this.tunisiesmsService.sendSms(
      phoneNumber,
      this.formatOtpMessage(code),
    );
  }

  private formatOtpMessage(code: string): string {
    const ttlMinutes = this.configService.get<number>('otp.ttlMinutes') ?? 5;
    return `Votre code StockUp est ${code}. Il expire dans ${ttlMinutes} minutes.`;
  }
}
