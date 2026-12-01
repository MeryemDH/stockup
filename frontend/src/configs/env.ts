/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { z } from 'zod';

/* -------------------------------------------------------------------------- */
/*                                   Config                                   */
/* -------------------------------------------------------------------------- */

const schema = z.object({
  VITE_NODE_ENV: z
    .enum(['development', 'test', 'staging', 'production'])
    .default('development'),
  VITE_STOCKUP_API_BASE_URL: z
    .string()
    .default(window.location.origin + '/api/v1'),
  VITE_CRYPTO_JS_SECRET: z.string(),
  VITE_SENTRY_DSN: z.string(),
  VITE_ENV: z.string()
});

const parsed = schema.safeParse(import.meta.env);

if (!parsed.success) {
  console.log('HELLO');
  throw new Error(
    `❌ Invalid environment variables: ${JSON.stringify(parsed.error.format(), null, 4)}`
  );
}

export const env = {
  nodeEnv: parsed.data.VITE_NODE_ENV,
  StockUp: {
    api: {
      baseUrl: parsed.data.VITE_STOCKUP_API_BASE_URL
    }
  },
  cryptoJs: {
    secret: parsed.data.VITE_CRYPTO_JS_SECRET
  },
  sentry: {
    dsn: parsed.data.VITE_SENTRY_DSN
  },
  isLocal: import.meta.env.DEV,
  isDevelop: parsed.data.VITE_ENV === 'development',
  isStaging: parsed.data.VITE_ENV === 'staging',
  isProduction: parsed.data.VITE_ENV === 'production',
  environment: parsed.data.VITE_ENV
} as const;
