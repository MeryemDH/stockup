/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { HealthModule } from './health/health.module';
import databaseConfig from './database/database.config';

/* -------------------------------------------------------------------------- */
/*                                 App Module                                  */
/* -------------------------------------------------------------------------- */
@Module({
  /* ------------------------------------------------------------------------ */
  /*                                 Imports                                   */
  /* ------------------------------------------------------------------------ */
  imports: [
    /**
     * ConfigModule
     *
     * - Loads environment variables from the appropriate `.env` file based on NODE_ENV
     * - isGlobal: makes ConfigModule available throughout the app without importing it in other modules
     * - cache: improves performance by caching loaded environment variables
     */
    ConfigModule.forRoot({
      cache: true,
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      load: [databaseConfig],
    }),

    DatabaseModule,

    HealthModule,
  ],

  /* ------------------------------------------------------------------------ */
  /*                              Controllers                                  */
  /* ------------------------------------------------------------------------ */
  controllers: [AppController],

  /* ------------------------------------------------------------------------ */
  /*                                Providers                                   */
  /* ------------------------------------------------------------------------ */
  providers: [AppService],
})
export class AppModule {}
