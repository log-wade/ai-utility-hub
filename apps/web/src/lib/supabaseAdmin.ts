import { createClient } from "@supabase/supabase-js";

type Database = any;

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error("Supabase admin env vars missing (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).");
  }

  return createClient<Database>(url, serviceKey, {
    auth: {
      persistSession: false,
    },
  });
}

