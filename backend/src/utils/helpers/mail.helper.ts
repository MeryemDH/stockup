/* ************************************************************************** */
/*                              Dependencies                                  */
/* ************************************************************************** */

import { Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                              Mail Helper                                   */
/* -------------------------------------------------------------------------- */

const logger = new Logger('MailHelper');

/**
 * Builds a reset password link with the provided token.
 *
 * @param resetPasswordToken - un-hashed token to include in the reset URL
 * @param config   - ConfigService to retrieve frontend URL
 * @returns The complete reset password link
 */
export function buildResetLink(
  resetPasswordToken: string,
  config: ConfigService,
): string {
  const frontendUrl = config.getOrThrow<string>('FRONTEND_URL');
  return `${frontendUrl}/reset-password?resetPasswordToken=${resetPasswordToken}`;
}

/**
 * Sends an email using the MailerService.
 * Errors are swallowed — SMTP failures must never affect the HTTP response
 * (prevents user enumeration via timing/error differences).
 *
 * @param mailerService - MailerService instance
 * @param options       - Email options (to, subject, html)
 */
export async function sendMail(
  mailerService: MailerService,
  options: {
    to: string;
    subject: string;
    html: string;
  },
): Promise<void> {
  try {
    await mailerService.sendMail(options);
    logger.log(`Email "${options.subject}" sent to ${options.to}`);
  } catch (error) {
    logger.error(
      `Failed to send email "${options.subject}" to ${options.to}`,
      error instanceof Error ? error.stack : String(error),
    );
  }
}
