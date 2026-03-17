/* ************************************************************************** */
/*                              Dependencies                                  */
/* ************************************************************************** */

import { defineConfig } from 'prisma/config';
import * as dotenv from 'dotenv';
/* -------------------------------------------------------------------------- */
/*                                  prisma config                             */
/* -------------------------------------------------------------------------- */

dotenv.config({
  path: `.env.${process.env.NODE_ENV || 'development'}`,
});
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'ts-node prisma/seeder/db-seeder.ts',
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
