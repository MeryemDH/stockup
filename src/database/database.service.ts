/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// NestJS core
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';

// Database layer (Prisma + PostgreSQL)
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

/* -------------------------------------------------------------------------- */
/*                             Database Service                               */
/* -------------------------------------------------------------------------- */

/**
 * DatabaseService
 *
 * Extends PrismaClient and integrates it with NestJS lifecycle.
 * Uses a PostgreSQL connection pool via Prisma adapter.
 */
@Injectable()
export class DatabaseService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly pool: Pool;

  constructor() {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });

    const adapter = new PrismaPg(pool);
    super({ adapter });

    this.pool = pool;
  }

  async onModuleInit() {
    await this.$connect();
    console.log('✅ Prisma connected');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    // $disconnect() does not close the pg pool — it must be ended explicitly
    await this.pool.end();
    console.log('❌ Prisma disconnected');
  }
}
