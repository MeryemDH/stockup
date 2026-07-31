/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '../features/auth/auth.module';
import { ProductModule } from '../features/product/product.module';
import authConfig from '../config/auth.config';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { APP_GUARD } from '@nestjs/core';
import { CategoryModule } from 'src/features/category/category.module';
import databaseConfig from 'src/config/database.config';
import { DatabaseModule } from 'src/database/database.module';
import { HealthModule } from 'src/health/health.module';
import { MetricsController } from 'src/metrics/metrics.controller';
import { TwilioModule } from 'src/common/modules/twilio/twilio.module';
import { twilioConfig } from 'src/config/twilio.config';
import { otpConfig } from 'src/config/otp.config';
import { tunismsConfig } from 'src/config/tunisms.config';
import { UploadModule } from 'src/common/modules/upload/upload.module';
import { InternalUsersModule } from 'src/features/internal-users/internal-users.module';
import { CustomersModule } from 'src/features/customers/customers.module';
import { CartModule } from 'src/features/cart/cart.module';
import { DiscountsModule } from 'src/features/discounts/discounts.module';
import { OrdersModule } from 'src/features/orders/orders.module';
import { SettingsModule } from 'src/features/settings/settings.module';
import { DashboardModule } from 'src/features/dashboard/dashboard.module';
import { InteractionModule } from 'src/features/interaction/interaction.module';
import { RecommendationModule } from 'src/features/recommendation/recommendation.module';
import { NotificationsModule } from 'src/features/notifications/notifications.module';
import { CustomNotificationsModule } from 'src/features/custom-notifications/custom-notifications.module';
import { FavoritesModule } from 'src/features/favorites/favorites.module';
import { SuggestedProductsModule } from 'src/features/suggested-products/suggested-products.module';
import { CalendarModule } from 'src/features/calendar/calendar.module';
import { AnalyticsModule } from 'src/features/analytics/analytics.module';
import { InternalAiModule } from 'src/features/internal-ai/internal-ai.module';
import { AiModule } from 'src/features/ai/ai.module';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';
import { HomeBannersModule } from 'src/features/home-banners/home-banners.module';
import { AnalyticsReportModule } from 'src/features/analytics-report/analytics-report.module';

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
      ignoreEnvFile: ['production', 'staging'].includes(
        process.env.NODE_ENV || '',
      ),
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      load: [
        databaseConfig,
        authConfig,
        twilioConfig,
        otpConfig,
        tunismsConfig,
      ],
    }),

    EventEmitterModule.forRoot({ wildcard: false, delimiter: '.' }),
    ScheduleModule.forRoot(),
    PrometheusModule.register({
      controller: MetricsController,
    }),
    DatabaseModule,
    AuthModule,
    ProductModule,
    CategoryModule,
    HealthModule,
    TwilioModule,
    UploadModule,
    InternalUsersModule,
    CustomersModule,
    DiscountsModule,
    CartModule,
    OrdersModule,
    SettingsModule,
    DashboardModule,
    InteractionModule,
    RecommendationModule,
    NotificationsModule,
    CustomNotificationsModule,
    FavoritesModule,
    SuggestedProductsModule,
    CalendarModule,
    AnalyticsModule,
    InternalAiModule,
    AiModule,
    HomeBannersModule,
    AnalyticsReportModule,
  ],

  /* ------------------------------------------------------------------------ */
  /*                              Controllers                                 */
  /* ------------------------------------------------------------------------ */
  controllers: [AppController],

  /* ------------------------------------------------------------------------ */
  /*                                Providers                                 */
  /* ------------------------------------------------------------------------ */
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
