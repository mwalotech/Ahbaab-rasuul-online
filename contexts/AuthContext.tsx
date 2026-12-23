"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { markVisit } from "@/lib/userData";

export type Member = { id: string; name: string; email: string; interests: string[]; books: string[]; onboarded: boolean };
type Raw = { id: string; email?: string; user_metadata?: Record<string, unknown> };

interface AuthValue {
  user: Member | null;
  /** True only once we know the visitor is not signed in, so members never see a lock by mistake. */
  isGuest: boolean;
  isLoggedIn: boolean;
  loading: boolean;
  saveProfile: (data: { interests?: string[]; books?: string[]; onboarded?: boolean }) => Promise<boolean>;
}
const Ctx = createContext<AuthValue | null>(null);

const toMember = (u: Raw): Member => {
  const m = u.user_metadata ?? {};
  return {
    id: u.id, email: u.email ?? "", name: String(m.full_name ?? m.name ?? u.email?.split("@")[0] ?? ""),
    interests: Array.isArray(m.interests) ? (m.interests as string[]) : [], books: Array.isArray(m.books) ? (m.books as string[]) : [],
    onboarded: Boolean(m.onboarded),
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Member | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const { data } = getBrowserClient().auth.onAuthStateChange((_event: string, session: { user: Raw } | null) => {
      setUser(session ? toMember(session.user) : null);
      setLoading(false);
      if (session) markVisit(session.user.id);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const saveProfile = useCallback<AuthValue["saveProfile"]>(async (data) => {
    if (!isSupabaseConfigured) return false;
    const { data: res, error } = await getBrowserClient().auth.updateUser({ data });
    if (res.user) setUser(toMember(res.user as Raw));
    return !error;
  }, []);

  const value = useMemo(() => ({ user, loading, isLoggedIn: !!user, isGuest: !loading && !user, saveProfile }), [user, loading, saveProfile]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
