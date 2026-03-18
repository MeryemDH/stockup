/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { createHash, randomBytes } from 'crypto';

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

export { hashToken, generateRandomHex };
