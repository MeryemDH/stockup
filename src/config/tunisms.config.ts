/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                            TuniSMS Configuration                           */
/* -------------------------------------------------------------------------- */

const tunismsConfig = registerAs('tunisms', () => ({
  baseUrl: process.env.TUNISIESMS_BASE_URL,
  apiKey: process.env.TUNISIESMS_API_KEY,
  sender: process.env.TUNISIESMS_SENDER,
}));

export { tunismsConfig };
