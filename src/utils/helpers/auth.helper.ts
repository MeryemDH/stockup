import { PIN_CODE_EXPIRY_MINUTES } from '../constants';
import * as bcrypt from 'bcryptjs';

/* -------------------------------------------------------------------------- */
/*                               Auth Helpers                                 */
/* -------------------------------------------------------------------------- */

/**
 * Centralizes bcrypt hashing logic with configured rounds.
 * @param value - The value to hash
 * @param rounds - The number of bcrypt rounds (default: 12)
 * @returns Hashed value
 */
async function hashValue(value: string, rounds: number = 12): Promise<string> {
  return bcrypt.hash(value, rounds);
}

function getPinExpiry(): Date {
  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + PIN_CODE_EXPIRY_MINUTES);
  return expiry;
}

/**
 * Returns true if the user must wait before requesting a new PIN.
 * The cooldown window is 1 minute after the PIN was originally sent.
 *
 * @param pinExpiresAt - The expiry date stored in DB for the current PIN.
 * @param cooldownMs   - Cooldown in milliseconds (default: 60s).
 */
function isPinRateLimited(
  pinExpiresAt: Date,
  cooldownMs: number = 60 * 1000,
): boolean {
  const pinSentAt = new Date(
    pinExpiresAt.getTime() - PIN_CODE_EXPIRY_MINUTES * 60 * 1000,
  );
  const cooldownEndsAt = new Date(pinSentAt.getTime() + cooldownMs);
  return new Date() < cooldownEndsAt;
}

export { getPinExpiry, isPinRateLimited, hashValue };
