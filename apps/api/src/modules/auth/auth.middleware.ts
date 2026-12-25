import type { RequestHandler } from 'express';
import type { AuthUser } from '@english-checkpoint/shared';
import { z } from 'zod';
import { env } from '../../config/env.js';
import { createPublicSupabaseClient } from '../../lib/supabase.js';

const verifier = createPublicSupabaseClient();
const expectedIssuer = `${new URL(env.SUPABASE_URL).origin}/auth/v1`;

export const requireAuth: RequestHandler = async (request, response, next) => {
  const token = request.get('authorization')?.match(/^Bearer ([^\s]+)$/i)?.[1];
  if (!token) {
    response.status(401).json({ message: 'Authentication required.' });
    return;
  }
  if (!verifier) {
    response.status(503).json({ message: 'Authentication service is not configured.' });
    return;
  }
  try {
    const { data, error } = await verifier.auth.getClaims(token);
    const claims = data?.claims;
    const audience = claims?.aud;
    const authenticated = typeof audience === 'string' ? audience === 'authenticated' : Array.isArray(audience) && audience.includes('authenticated');
    if (error || !claims || claims.iss !== expectedIssuer || claims.role !== 'authenticated' || !authenticated || claims.is_anonymous === true || !z.uuid().safeParse(claims.sub).success) {
      response.status(401).json({ message: 'Invalid or expired session.' });
      return;
    }
    const user: AuthUser = { id: claims.sub, email: typeof claims.email === 'string' ? claims.email : null };
    response.locals.user = user;
    response.locals.accessToken = token;
    next();
  } catch {
    response.status(503).json({ message: 'Unable to verify session. Try again.' });
  }
};
