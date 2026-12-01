/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtHelper } from 'src/utils/helpers/jwt.helper';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategies/local.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JWT_ACCESS_EXPIRES_IN } from 'src/utils/constants';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RefreshTokenStrategy } from './strategies/refresh-token.strategy';
import { MailModule } from 'src/mail/mail.module';
import { DatabaseModule } from 'src/database/database.module';

/* ------------------------------------------------------------------------ */
/*                                 Auth Module                              */
/* ------------------------------------------------------------------------ */

@Module({
  imports: [
    DatabaseModule,
    PassportModule,
    MailModule,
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
    AuthService,
    JwtHelper,
    LocalStrategy,
    JwtStrategy,
    RefreshTokenStrategy,
    JwtStrategy,
  ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
