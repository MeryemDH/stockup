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
 * - TWILIO_MESSAGING_SERVICE_SID: Messaging Service SID (MG...) — when set,
 *   used as the sender for both SMS and WhatsApp instead of the individual
 *   phone numbers below. Enables number pooling and sticky sender via Twilio Copilot.
 * - TWILIO_PHONE_NUMBER: Twilio SMS phone number (e.g., +1234567890) — used only
 *   when TWILIO_MESSAGING_SERVICE_SID is not set.
 * - TWILIO_WHATSAPP_NUMBER: Twilio WhatsApp phone number (e.g., +1234567890) — used
 *   only when TWILIO_MESSAGING_SERVICE_SID is not set.
 */
const twilioConfig = registerAs('twilio', () => ({
  accountSid: process.env.TWILIO_ACCOUNT_SID,
  authToken: process.env.TWILIO_AUTH_TOKEN,
  messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_SID,
  phoneNumber: process.env.TWILIO_PHONE_NUMBER,
  whatsappNumber: process.env.TWILIO_WHATSAPP_NUMBER,
  verifyServiceSid: process.env.TWILIO_VERIFY_SERVICE_SID,
  verifyDefaultChannel: process.env.TWILIO_VERIFY_DEFAULT_CHANNEL,
}));
export { twilioConfig };
