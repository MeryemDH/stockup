/* ************************************************************************** */
/*                              Dependencies                                  */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { buildResetLink, sendMail } from 'src/utils/helpers/mail.helper';
import { resetPasswordTemplate } from './templates/reset-password.template';

/*--------------------------------------------------------------------------- */
/*                               Mail Constants                               */
/* -------------------------------------------------------------------------- */
export const MAIL_CONSTANTS = {
  RESET_PASSWORD: {
    SUBJECT: 'Reset Your Password',
    EXPIRES_IN_MINUTES: 15,
  },
} as const;

/* -------------------------------------------------------------------------- */
/*                                  Mail Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class MailService {
  constructor(
    private readonly mailerService: MailerService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Sends a password-reset email containing a one-time link.
   *
   * @param email    - recipient address
   * @param resetPasswordToken - un-hashed token included in the reset URL
   *
   * Security: raw token is sent to the user, only its hash lives in the DB.
   * Errors are swallowed here — SMTP failures must never affect the HTTP response
   * (prevents user enumeration via timing/error differences).
   */
  async sendResetPasswordEmail(
    email: string,
    resetPasswordToken: string,
  ): Promise<void> {
    const { SUBJECT, EXPIRES_IN_MINUTES } = MAIL_CONSTANTS.RESET_PASSWORD;

    const resetLink = buildResetLink(resetPasswordToken, this.config);
    const html = resetPasswordTemplate({
      resetLink,
      expiresInMinutes: EXPIRES_IN_MINUTES,
    });

    await sendMail(this.mailerService, { to: email, subject: SUBJECT, html });
  }
}
