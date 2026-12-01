/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { OtpService } from './otp/otp.service';
import { TwilioVerifyService } from './twilio-verify.service';
import { TwilioService } from './twilio.service';

/* -------------------------------------------------------------------------- */
/*                                Twilio Module                               */
/* -------------------------------------------------------------------------- */
@Module({
  providers: [TwilioService, OtpService, TwilioVerifyService],
  exports: [TwilioService, OtpService, TwilioVerifyService],
})
export class TwilioModule {}
