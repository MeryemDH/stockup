/* ************************************************************************** */
/*                               Dependencies                                */
/* ************************************************************************** */
import { ConfigService } from '@nestjs/config';
import { MailerOptions } from '@nestjs-modules/mailer';

/* -------------------------------------------------------------------------- */
/*                           Mail Configuration Factory                       */
/* -------------------------------------------------------------------------- */

export const mailConfig = (config: ConfigService): MailerOptions => ({
  transport: {
    host: config.get<string>('MAIL_HOST'),
    port: config.get<number>('MAIL_PORT'),
    secure: false,
    auth: {
      user: config.get<string>('MAIL_USER'),
      pass: config.get<string>('MAIL_PASS'),
    },
    tls: {
      rejectUnauthorized: process.env.NODE_ENV === 'production',
    },
  },
  defaults: {
    from: config.get<string>('MAIL_FROM'),
  },
});
