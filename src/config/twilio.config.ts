/* ************************************************************************** */
/*                               Dependencies                                */
/* ************************************************************************** */
import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                        Twilio Configuration                                */
/* -------------------------------------------------------------------------- */

/**
 * Twilio configuration using NestJS ConfigModule.
 * Provides centralized access to Twilio credentials and settings.
 *
 * Environment variables:
 * - TWILIO_ACCOUNT_SID: Twilio Account SID
 * - TWILIO_AUTH_TOKEN: Twilio Authentication Token
 * - TWILIO_PHONE_NUMBER: Twilio SMS phone number (e.g., +1234567890)
 * - TWILIO_WHATSAPP_NUMBER: Twilio WhatsApp phone number (e.g., +1234567890)
 */
const twilioConfig = registerAs('twilio', () => ({
  accountSid: process.env.TWILIO_ACCOUNT_SID,
  authToken: process.env.TWILIO_AUTH_TOKEN,
  phoneNumber: process.env.TWILIO_PHONE_NUMBER,
  whatsappNumber: process.env.TWILIO_WHATSAPP_NUMBER,
}));
export { twilioConfig };
