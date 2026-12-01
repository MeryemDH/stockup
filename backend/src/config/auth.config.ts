/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { registerAs } from '@nestjs/config';
import { ERRORS } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Auth Configuration                              */

/* -------------------------------------------------------------------------- */
/*                            Auth Configuration                              */
/* -------------------------------------------------------------------------- */

/**
 * Registers auth configuration namespace
 * Accessible via: configService.get('auth.bcryptRounds')
 *
 * JWT secrets are required — missing values cause a startup failure
 * rather than silently using insecure defaults.
 */
const authConfig = registerAs('auth', () => {
  if (!process.env.JWT_ACCESS_SECRET) {
    throw new Error(ERRORS.auth.jwtAccessSecretMissing.message);
  }
  if (!process.env.JWT_REFRESH_SECRET) {
    throw new Error(ERRORS.auth.jwtRefreshSecretMissing.message);
  }

  return {
    bcryptRounds: parseInt(process.env.AUTH_BCRYPT_ROUNDS || '12', 10),
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET,
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  };
});

export default authConfig;
