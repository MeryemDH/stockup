/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { OtpService } from './otp/otp.service';
import { TwilioService } from './twilio.service';

/* -------------------------------------------------------------------------- */
/*                                Twilio Module                               */
/* -------------------------------------------------------------------------- */
@Module({
  providers: [TwilioService, OtpService],
  exports: [TwilioService, OtpService],
})
export class TwilioModule {}
