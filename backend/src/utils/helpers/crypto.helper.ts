/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { createHash, randomBytes, randomInt } from 'crypto';

/* -------------------------------------------------------------------------- */
/*                                 Crypto Function                            */
/* -------------------------------------------------------------------------- */

/**
 * Hashes the given raw token and returns the hashed token as a string.
 * @param rawToken - The raw token to hash.
 * @returns The hashed token as a string.
 */
function hashToken(rawToken: string): string {
  return createHash('sha256').update(rawToken).digest('hex');
}
/**
 * Generates a random hexadecimal string with the given number of bytes.
 * @param bytes - The number of bytes in the generated hexadecimal string.
 * @returns A random hexadecimal string of the given number of bytes.
 */
const generateRandomHex = (bytes = 32): string =>
  randomBytes(bytes).toString('hex');

/**
 * Generates a random 4-digit PIN as a string.
 * @returns A random 4-digit PIN as a string.
 */
const generatePin = (): string => {
  return randomInt(0, 10000).toString().padStart(4, '0');
};

export { hashToken, generateRandomHex, generatePin };
