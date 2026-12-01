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
  /* ------------------------------------------------------------------------ */
  /*                               Constructor                                */
  /* ------------------------------------------------------------------------ */

  /**
   * Initializes the PostgreSQL pool
   * and passes the Prisma adapter to the base PrismaClient.
   */
  constructor() {
    // Create PostgreSQL connection pool using DATABASE_URL

    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      keepAlive: true,
      keepAliveInitialDelayMillis: 10_000,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });

    // Attach Prisma to the pg pool via adapter
    const adapter = new PrismaPg(pool);

    // Initialize PrismaClient with the adapter
    super({ adapter });
  }

  /* ------------------------------------------------------------------------ */
  /*                            Lifecycle Hook                                */
  /* ------------------------------------------------------------------------ */

  /**
   * Automatically connects Prisma when the NestJS module initializes.
   */
  async onModuleInit() {
    await this.$connect();
    console.log('✅ Prisma connected');
  }

  /**
   * Called automatically during application shutdown.
   * Ensures Prisma disconnects cleanly from the database.
   */
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('❌ Prisma disconnected');
  }
}
