import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Expo inlines EXPO_PUBLIC_ variables into the app bundle at build time, so
// only the project URL and the publishable key belong here. Both are public
// by design; grants and RLS in the database decide what they can do.
// Dot notation is required for Expo to inline them.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

function createCatalogueClient(): { client: SupabaseClient | null; error: string | null } {
  if (!url || !key) {
    return {
      client: null,
      error:
        'Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY to .env, then reload the app.',
    };
  }

  try {
    const client = createClient(url, key, {
      // The catalogue is public and has no sign-in, so there is no session to keep.
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    return { client, error: null };
  } catch (cause) {
    const reason = cause instanceof Error ? cause.message : String(cause);
    return { client: null, error: `Supabase configuration is invalid: ${reason}` };
  }
}

const { client, error } = createCatalogueClient();

/** The shared Supabase client, or null when configuration is missing or invalid. */
export const supabase = client;

/** A readable reason when `supabase` is null. */
export const supabaseConfigError = error;
