import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env.js';

export function createPublicSupabaseClient() {
  if (!env.SUPABASE_PUBLISHABLE_KEY) {
    return undefined;
  }

  return createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

// One client per verified request. PostgREST uses the caller's JWT rather than a service-role key.
export function createUserSupabaseClient(token: string) {
  if (!env.SUPABASE_PUBLISHABLE_KEY) throw new Error('Supabase is not configured.');
  return createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
    accessToken: async () => token,
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

// Only used by the authenticated exercise grader; never forward a user's bearer token.
export function createGradingSupabaseClient() {
  if (!env.SUPABASE_SECRET_KEY) return undefined;
  return createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
