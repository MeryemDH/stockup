/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { TunisiesmsOtpProvider } from './tunisiesms-otp.provider';
import { TunisiesmsService } from './tunisms.service';

/* -------------------------------------------------------------------------- */
/*                               TuniSMS Module                               */
/* -------------------------------------------------------------------------- */

@Module({
  providers: [TunisiesmsService, TunisiesmsOtpProvider],
  exports: [TunisiesmsService, TunisiesmsOtpProvider],
})
export class TunisiesmsModule {}
