/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtHelper } from 'src/utils/helpers/token.helper';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategies/local.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JWT_ACCESS_EXPIRES_IN } from 'src/utils/constants';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RefreshTokenStrategy } from './strategies/refresh-token.strategy';
import { MailModule } from 'src/common/modules/mail/mail.module';
import { DatabaseModule } from 'src/database/database.module';
import { MobileAuthService } from './mobile-auth.service';
import { BackOfficeAuthService } from './backoffice-auth.service';
import { HashValueHelper } from 'src/utils/helpers/hash-value.helper';
import { TwilioModule } from 'src/common/modules/twilio/twilio.module';
import { MobileLocalStrategy } from './strategies/mobile-local.strategy';
import { TunisiesmsModule } from 'src/common/modules/tunisms/tunisms.module';

/* ------------------------------------------------------------------------ */
/*                                 Auth Module                              */
/* ------------------------------------------------------------------------ */

@Module({
  imports: [
    DatabaseModule,
    PassportModule,
    MailModule,
    TwilioModule,
    TunisiesmsModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('auth.jwtAccessSecret'),
        signOptions: {
          expiresIn: JWT_ACCESS_EXPIRES_IN,
          algorithm: 'HS256',
        },
      }),
    }),
  ],
  providers: [
    MobileAuthService,
    BackOfficeAuthService,
    JwtHelper,
    LocalStrategy,
    RefreshTokenStrategy,
    JwtStrategy,
    HashValueHelper,
    MobileLocalStrategy,
  ],
  controllers: [AuthController],
  exports: [MobileAuthService, BackOfficeAuthService, HashValueHelper],
})
export class AuthModule {}
