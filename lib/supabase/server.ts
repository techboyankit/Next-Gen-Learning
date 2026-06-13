
import { createClient } from '@supabase/supabase-js';

// Simple server-side Supabase client creator. It reads URL and ANON key from
// environment variables. Adjust as needed for your deployment.

export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';
  return createClient(url, key);
}

