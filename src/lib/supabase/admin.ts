import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';
import { getPublicSupabaseEnv, getServiceRoleKey } from '@/lib/env';

/**
 * Creates a server-only privileged Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * Returns null if the key is not configured so callers can fail closed with an honest setup message.
 */
export function createAdminClient() {
  const serviceKey = getServiceRoleKey();
  if (!serviceKey) {
    return null;
  }
  const { NEXT_PUBLIC_SUPABASE_URL } = getPublicSupabaseEnv();
  return createSupabaseClient<Database>(NEXT_PUBLIC_SUPABASE_URL, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
