import { config } from 'dotenv';
import { z } from 'zod';

if (process.env.NODE_ENV !== 'production' || process.env.DOTENV_CONFIG_PATH) {
  config({ path: process.env.DOTENV_CONFIG_PATH || '.env.hosted', quiet: true });
}

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  HOST: z.string().min(1).default('127.0.0.1'),
  SERVE_WEB: z.enum(['true','false']).default('false').transform(value=>value==='true'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  CLIENT_URL: z.url().default('http://localhost:5173'),
  SUPABASE_URL: z.url(),
  SUPABASE_PUBLISHABLE_KEY: z.string().default(''),
  SUPABASE_SECRET_KEY: z.string().trim().default(''),
});

const result = schema.safeParse(process.env);
if (!result.success) {
  throw new Error(`Invalid environment variables: ${result.error.issues.map((issue) => issue.path.join('.')).join(', ')}`);
}

export const env = result.data;
