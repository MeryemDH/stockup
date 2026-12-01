/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                          Database Configuration                            */
/* -------------------------------------------------------------------------- */

/**
 * Registers database configuration namespace
 * Accessible via: configService.get('database.url')
 */
const databaseConfig = registerAs('database', () => ({
  url: process.env.DATABASE_URL,
}));

export default databaseConfig;
