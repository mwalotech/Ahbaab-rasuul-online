import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getBrowserClient } from "@/lib/supabase/browser";

export type SignInResult = "ok" | "invalid" | "needEmail";

export async function signIn(identifier: string, password: string): Promise<SignInResult> {
  if (isSupabaseConfigured) {
    if (!identifier.includes("@")) return "needEmail";
    const { error } = await getBrowserClient().auth.signInWithPassword({ email: identifier.trim(), password });
    return error ? "invalid" : "ok";
  }
  const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifier, password }) }).catch(() => null);
  return res && res.ok ? "ok" : "invalid";
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured) await getBrowserClient().auth.signOut();
  else await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
}
