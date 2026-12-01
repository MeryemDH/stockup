/* ************************************************************************** */
/*                               Dependencies                                */
/* ************************************************************************** */
import { ConfigService } from '@nestjs/config';
import { MailerOptions } from '@nestjs-modules/mailer';
import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                           Mail Configuration Factory                       */
/* -------------------------------------------------------------------------- */

export default registerAs('mail', () => ({
  host: process.env.MAIL_HOST!,
  port: parseInt(process.env.MAIL_PORT!, 10),
  user: process.env.MAIL_USER!,
  pass: process.env.MAIL_PASS!,
  from: process.env.MAIL_FROM!,
  frontend: process.env.FRONTEND_URL!,
}));

export const mailConfig = (config: ConfigService): MailerOptions => ({
  transport: {
    host: config.getOrThrow<string>('MAIL_HOST'),
    port: config.getOrThrow<number>('MAIL_PORT'),
    secure: false, // true for port 465, false for 587
    auth: {
      user: config.getOrThrow<string>('MAIL_USER'),
      pass: config.getOrThrow<string>('MAIL_PASS'),
    },
    tls: {
      rejectUnauthorized: process.env.NODE_ENV === 'production',
    },
  },
  defaults: {
    from: config.getOrThrow<string>('MAIL_FROM'),
  },
});
