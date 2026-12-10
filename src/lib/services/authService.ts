import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { RUNTIME_CONFIG } from '@/src/lib/config/site';
import type { AuthUser } from '@/src/types/editorial';

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!RUNTIME_CONFIG.isSupabaseConfigured) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(RUNTIME_CONFIG.supabaseUrl, RUNTIME_CONFIG.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return cachedClient;
}

export async function getCurrentAuthUser(): Promise<AuthUser | null> {
  const client = getSupabaseClient();
  if (!client) {
    return null;
  }
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) {
    return null;
  }
  return {
    id: data.user.id,
    email: data.user.email ?? '',
    displayName: (data.user.user_metadata?.display_name as string | undefined) || data.user.email || 'Reader',
    provider: 'supabase',
    role: data.user.app_metadata?.role === 'editor' ? 'editor' : 'reader',
  };
}

export async function signInWithSupabase(
  email: string,
  password: string,
): Promise<{ ok: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      message: 'Supabase authentication is not configured in this local environment. Continue using Guest Mode or add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
    };
  }

  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, message: error.message };
  }
  return { ok: true, message: 'Signed in successfully.' };
}

export async function signUpWithSupabase(
  email: string,
  password: string,
  displayName: string,
): Promise<{ ok: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      message: 'Account creation requires Supabase Auth configuration. Guest Mode stores saved recipes locally in your browser.',
    };
  }

  const { error } = await client.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
    },
  });

  if (error) {
    return { ok: false, message: error.message };
  }
  return {
    ok: true,
    message: 'Check your inbox for an email verification link to activate your account.',
  };
}

export async function sendPasswordResetWithSupabase(
  email: string,
): Promise<{ ok: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      message: 'Password reset requires a configured Supabase Auth project.',
    };
  }
  const redirectTo = typeof window !== 'undefined' ? `${window.location.origin}/account` : undefined;
  const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) {
    return { ok: false, message: error.message };
  }
  return { ok: true, message: 'If an account exists for that email, a reset link has been dispatched.' };
}

export async function signOutWithSupabase(): Promise<void> {
  const client = getSupabaseClient();
  if (client) {
    await client.auth.signOut();
  }
}
