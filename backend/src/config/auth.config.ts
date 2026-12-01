/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                            Auth Configuration                              */
/* -------------------------------------------------------------------------- */

/**
 * Registers auth configuration namespace
 * Accessible via: configService.get('auth.bcryptRounds')
 */
const authConfig = registerAs('auth', () => ({
  bcryptRounds: parseInt(process.env.AUTH_BCRYPT_ROUNDS || '12', 10),
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'default_access_secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'default_refresh_secret',
}));

export default authConfig;
