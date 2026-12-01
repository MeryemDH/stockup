/* ************************************************************************** */
/*                              Dependencies                                  */
/* ************************************************************************** */

import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { buildResetLink, sendMail } from 'src/utils/helpers/mail.helper';
import { resetPasswordTemplate } from './templates/reset-password.template';
import { createInternalUserTemplate } from './templates/internal-user.template';
import { analyticsReportTemplate } from './templates/analytics-report.template';

/*--------------------------------------------------------------------------- */
/*                               Mail Constants                               */
/* -------------------------------------------------------------------------- */
export const MAIL_CONSTANTS = {
  RESET_PASSWORD: {
    SUBJECT: 'Reset Your Password',
    EXPIRES_IN_MINUTES: 5,
  },
  CREATE_INTERNAL_USER: {
    SUBJECT: 'Your Dashboard Account',
  },
} as const;

/* -------------------------------------------------------------------------- */
/*                                  Mail Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly isConfigured: boolean;

  constructor(
    private readonly mailerService: MailerService,
    private readonly config: ConfigService,
  ) {
    this.isConfigured = !!config.get<string>('MAIL_HOST');
    if (!this.isConfigured) {
      this.logger.warn(
        'Mail credentials not configured — emails will be simulated',
      );
    }
  }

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

    if (!this.isConfigured) {
      this.logger.debug(
        `[Mail][SIMULATED] ${SUBJECT} → ${email} | link: ${resetLink}`,
      );
      return;
    }

    const html = resetPasswordTemplate({
      resetLink,
      expiresInMinutes: EXPIRES_IN_MINUTES,
    });

    await sendMail(this.mailerService, { to: email, subject: SUBJECT, html });
  }
  async sendCreateInternalUserEmail(
    username: string,
    email: string,
    password: string,
    role: string,
  ): Promise<void> {
    if (!this.isConfigured) {
      this.logger.debug(
        `[Mail][SIMULATED] ${MAIL_CONSTANTS.CREATE_INTERNAL_USER.SUBJECT} → ${email}`,
      );
      return;
    }

    const signInUrl = this.config.getOrThrow<string>('FRONTEND_SIGNIN_URL');
    const html = createInternalUserTemplate({
      signInUrl,
      username,
      email,
      password,
      role,
      year: new Date().getFullYear(),
    });
    await sendMail(this.mailerService, {
      to: email,
      subject: MAIL_CONSTANTS.CREATE_INTERNAL_USER.SUBJECT,
      html,
    });
  }

  async sendAnalyticsReportEmail(
    username: string,
    email: string,
    pdfUrl: string,
    monthName: string,
    year: number,
  ): Promise<void> {
    const subject = `Rapport Analytics ${monthName} ${year} — StockUp`;

    if (!this.isConfigured) {
      this.logger.debug(`[Mail][SIMULATED] ${subject} → ${email}`);
      return;
    }

    const html = analyticsReportTemplate({ username, pdfUrl, monthName, year });

    await sendMail(this.mailerService, { to: email, subject, html });
  }
}
