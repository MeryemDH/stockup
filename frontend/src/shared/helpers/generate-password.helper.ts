/*----------------------------------------------------------------------------*/
/*                               generate-password.helper                      */
/*----------------------------------------------------------------------------*/
import { PASSWORD_REGEX } from '@shared/constants/regex';

export const generatePassword = (): string => {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghjkmnpqrstuvwxyz';
  const nums = '23456789';
  const special = '@$!%*?&'; // Exactly matching PASSWORD_REGEX
  const all = upper + lower + nums + special;
  const pick = (s: string) => s[Math.floor(Math.random() * s.length)];
  const result = [
    pick(upper),
    pick(upper),
    pick(lower),
    pick(lower),
    pick(nums),
    pick(nums),
    pick(special)
  ];

  while (result.length < 12) result.push(pick(all));
  const password = result.sort(() => Math.random() - 0.5).join('');

  // Validate against PASSWORD_REGEX to ensure it meets all requirements
  if (PASSWORD_REGEX.test(password)) {
    return password;
  }

  // If validation fails, regenerate
  return generatePassword();
};
