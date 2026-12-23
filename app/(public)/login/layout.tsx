"use client";
import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass mx-auto max-w-lg rounded-3xl border border-emerald/40 bg-white/10 p-6 text-center shadow-glow backdrop-blur-xl">
      <Logo size={128} />
      <p className="mt-2 font-display text-2xl">Welcome Back</p>
      <div className="mt-4 text-start">{children}</div>
      {isSupabaseConfigured && <button onClick={() => void getBrowserClient().auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/welcome` } })} className="mt-4 w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black">Continue with Google</button>}
      <p className="mt-4 text-sm">Don’t have an account? <Link href="/register" className="text-emerald-glow">Create Account</Link></p>
      <Link href="/forgot" className="text-sm text-emerald-glow">Forgot My Password</Link>
    </div>
  );
}
