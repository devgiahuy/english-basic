import { Router } from 'express';
import type { ApiErrorResponse, HealthResponse, SupabaseHealthResponse } from '@english-checkpoint/shared';
import { env } from '../../config/env.js';

export const healthRouter = Router();

healthRouter.get('/', (_request, response) => {
  const result: HealthResponse = { status: 'ok', service: 'english-checkpoint-api' };
  response.json(result);
});

// Setup diagnostics are available only on the development API.
if (env.NODE_ENV === 'development') {
  healthRouter.get('/supabase', async (_request, response) => {
    if (!env.SUPABASE_PUBLISHABLE_KEY) {
      const result: ApiErrorResponse = { message: 'Supabase publishable key is not configured.' };
      response.status(503).json(result);
      return;
    }

    try {
      const upstream = await fetch(new URL('/auth/v1/health', env.SUPABASE_URL), {
        headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY },
        signal: AbortSignal.timeout(5000),
      });
      await upstream.body?.cancel();
      if (!upstream.ok) {
        const result: ApiErrorResponse = { message: `Supabase Auth returned HTTP ${upstream.status}.` };
        response.status(503).json(result);
        return;
      }

      const result: SupabaseHealthResponse = { status: 'ok', service: 'auth' };
      response.json(result);
    } catch {
      const result: ApiErrorResponse = { message: 'Cannot reach Supabase Auth. Check the network and project URL.' };
      response.status(503).json(result);
    }
  });

}
