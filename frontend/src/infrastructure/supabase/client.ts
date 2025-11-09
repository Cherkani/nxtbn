import { createClient } from "@supabase/supabase-js";

import { env } from "../../env";

export const createSupabaseClient = () => {
  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: true,
      detectSessionInUrl: true,
    },
  });
};
