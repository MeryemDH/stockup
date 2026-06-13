/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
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
  constructor(private readonly tunisiesmsService: TunisiesmsService) {}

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
    return `Your StockUp verification code is: ${code}`;
  }
}
