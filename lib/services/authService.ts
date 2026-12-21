import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getBrowserClient } from "@/lib/supabase/browser";

export type SignInResult = "ok" | "invalid" | "needEmail";

export async function signIn(identifier: string, password: string): Promise<SignInResult> {
  if (!identifier.includes("@")) return "needEmail";
  if (!isSupabaseConfigured) return "invalid";
  const { error } = await getBrowserClient().auth.signInWithPassword({ email: identifier.trim(), password });
  return error ? "invalid" : "ok";
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured) await getBrowserClient().auth.signOut();
}
