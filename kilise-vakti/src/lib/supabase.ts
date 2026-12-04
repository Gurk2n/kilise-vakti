import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * The project URL is the https://<ref>.supabase.co address from the Supabase dashboard.
 * The publishable key is safe to ship in the client. Never place an sb_secret key here.
 */
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_KEY ?? 'sb_publishable_4R5BopFAsZ9-gj2y-Po2EA_zK-KWMut';

export function isSupabaseConfigured() {
  return /^https:\/\/.+/i.test(SUPABASE_URL) && SUPABASE_PUBLISHABLE_KEY.length > 0;
}

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : null;
