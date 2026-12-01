/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                              OTP Configuration                             */
/* -------------------------------------------------------------------------- */

const otpConfig = registerAs('otp', () => ({
  provider: (process.env.OTP_PROVIDER || 'twilio-verify').trim().toLowerCase(),
  length: parseInt(process.env.OTP_LENGTH || '4', 10),
  ttlMinutes: parseInt(process.env.OTP_TTL_MINUTES || '5', 10),
  resendCooldownSeconds: parseInt(
    process.env.OTP_RESEND_COOLDOWN_SECONDS || '60',
    10,
  ),
  // TODO: Enforce OTP_MAX_ATTEMPTS with persisted attempt counters in a follow-up security PR.
  maxAttempts: parseInt(process.env.OTP_MAX_ATTEMPTS || '5', 10),
}));

export { otpConfig };
