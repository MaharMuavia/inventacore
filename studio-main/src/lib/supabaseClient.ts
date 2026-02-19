import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type MessageRow = {
  id: string;
  full_name: string;
  email: string;
  message: string;
  created_at: string;
};

export type MessageInsert = {
  id?: string;
  full_name: string;
  email: string;
  message: string;
  created_at?: string;
};

type Database = {
  public: {
    Tables: {
      messages: {
        Row: MessageRow;
        Insert: MessageInsert;
        Update: Partial<MessageInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

type PublicSupabaseEnv = {
  url: string;
  anonKey: string;
};

function readPublicSupabaseEnv(): PublicSupabaseEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

let supabaseClient: SupabaseClient<Database> | null = null;

export function getSupabaseClient(): SupabaseClient<Database> | null {
  if (supabaseClient) {
    return supabaseClient;
  }

  const env = readPublicSupabaseEnv();
  if (!env) {
    return null;
  }

  supabaseClient = createClient<Database>(env.url, env.anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });

  return supabaseClient;
}

export function getMissingSupabaseEnvError(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url) {
    return 'Missing environment variable: NEXT_PUBLIC_SUPABASE_URL';
  }

  if (!anonKey) {
    return 'Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY';
  }

  return null;
}
