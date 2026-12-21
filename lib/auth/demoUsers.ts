import type { User } from "@/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const DEMO = [
  { id: "demo-admin", name: "Demo Admin", email: "admin@demo.local", password: "demo-admin-123", role: "admin" as const },
  { id: "demo-user", name: "Demo User", email: "user@demo.local", password: "demo-user-123", role: "user" as const },
];

// Demo accounts exist only without Supabase, and in production only if DEMO_AUTH=true is set explicitly.
export function demoEnabled(): boolean {
  if (isSupabaseConfigured) return false;
  if (process.env.DEMO_AUTH === "true") return true;
  return process.env.NODE_ENV !== "production" && process.env.DEMO_AUTH !== "false";
}

export function checkDemoCredentials(identifier: string, password: string): User | null {
  if (!demoEnabled()) return null;
  const id = identifier.trim().toLowerCase();
  const u = DEMO.find((d) => (d.email === id || d.email.split("@")[0] === id) && d.password === password);
  return u ? { id: u.id, name: u.name, email: u.email, role: u.role } : null;
}
