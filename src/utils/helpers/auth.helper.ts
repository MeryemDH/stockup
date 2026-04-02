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

export { getPinExpiry, hashValue };
