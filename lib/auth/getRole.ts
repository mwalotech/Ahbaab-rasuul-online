import { cookies } from "next/headers";
import type { Role } from "@/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabase } from "@/lib/supabase/server";
import { SESSION_COOKIE, verifySession } from "./session";

// Server-side role lookup. Supabase mode reads the role from the profiles table (never from the client).
export async function getRole(): Promise<Role | null> {
  if (isSupabaseConfigured) {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    return data?.role === "admin" ? "admin" : "user";
  }
  const s = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return s?.role ?? null;
}
