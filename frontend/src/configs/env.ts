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
  VITE_ENV: z.string(),
  VITE_CLOUDINARY_CLOUD_NAME: z.string().min(1),
  VITE_CLOUDINARY_UPLOAD_PRESET: z.string().min(1),
  VITE_CLOUDINARY_API_KEY: z.string().min(1)
});

const parsed = schema.safeParse(import.meta.env);

if (!parsed.success) {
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
  cloudinary: {
    cloudName: parsed.data.VITE_CLOUDINARY_CLOUD_NAME,
    uploadPreset: parsed.data.VITE_CLOUDINARY_UPLOAD_PRESET,
    apiKey: parsed.data.VITE_CLOUDINARY_API_KEY
  },
  isLocal: import.meta.env.DEV,
  isDevelop: parsed.data.VITE_ENV === 'development',
  isStaging: parsed.data.VITE_ENV === 'staging',
  isProduction: parsed.data.VITE_ENV === 'production',
  environment: parsed.data.VITE_ENV
} as const;
