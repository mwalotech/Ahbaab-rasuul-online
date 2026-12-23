"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import Logo from "@/components/layout/Logo";
import { useAuth } from "@/contexts/AuthContext";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function RegisterPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ name: string; confirm: boolean } | null>(null);

  async function google() {
    if (!isSupabaseConfigured) return setNote("Usajili haujawashwa bado.");
    const { error } = await getBrowserClient().auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/welcome` } });
    if (error) setNote("Google haijawashwa. Tumia email.");
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isSupabaseConfigured) return setNote("Usajili haujawashwa bado.");
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    setBusy(true);
    setNote("");
    const { data, error } = await getBrowserClient().auth.signUp({
      email: String(f.get("email")), password: String(f.get("password")),
      options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/welcome` },
    });
    setBusy(false);
    if (error) return setNote("Imeshindikana kusajili. Labda email hii tayari imesajiliwa.");
    setDone({ name, confirm: !data.session });
    if (data.session) setTimeout(() => router.push("/welcome"), 2500);
  }

  const field = "w-full rounded-xl border border-white/15 bg-obsidian-900/70 px-4 py-3 text-ink";
  if (done) return (
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} role="status" className="glass mx-auto max-w-md rounded-3xl border border-emerald p-8 text-center shadow-glow">
      <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-emerald">
        <svg viewBox="0 0 52 52" className="h-16 w-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path className="tick" pathLength={1} d="M13 27l9 9 17-19" /></svg>
      </div>
      <h1 className="mt-5 font-display text-2xl">Ahlan Wa Sahlan, {done.name}!</h1>
      <p className="mt-2 text-ink-dim">{done.confirm ? "Fungua email yako na ubonyeze link ya kuthibitisha ili akaunti ianze kufanya kazi." : "Your account is ready"}</p>
    </motion.div>
  );
  return (
    <div className="glass mx-auto max-w-md rounded-3xl border border-emerald/40 p-6 text-center shadow-glow">
      <Logo size={120} />
      <h1 className="mt-2 font-display text-2xl">Create your FREE account</h1>
      <p className="mx-auto mt-2 w-fit rounded-full border border-emerald/50 px-3 py-1 text-xs text-emerald-glow">Free Forever - No Payment</p>
      {isLoggedIn ? <p className="mt-6">Tayari umeingia. <Link href="/profile" className="text-emerald-glow underline">Fungua Profile</Link></p> : <>
        <button onClick={google} className="mt-5 min-h-12 w-full rounded-full bg-white px-4 font-semibold text-black">Continue with Google</button>
        <p className="my-3 text-xs text-ink-dim">au kwa email</p>
        <form onSubmit={submit} className="space-y-3 text-start">
          <input name="name" required maxLength={80} autoComplete="name" aria-label="Full Name" placeholder="Full Name" className={field} />
          <input name="email" type="email" required autoComplete="email" aria-label="Email" placeholder="Email" className={field} />
          <input name="password" type="password" required minLength={8} autoComplete="new-password" aria-label="Password" placeholder="Password (herufi 8+)" className={field} />
          <button disabled={busy} className="btn-primary w-full disabled:opacity-50">{busy ? "Subiri..." : "Register FREE"}</button>
        </form>
        <p role="alert" className="mt-2 text-sm text-amber-200">{note}</p>
        <p className="mt-3 text-sm">Una akaunti? <Link href="/login" className="text-emerald-glow">Ingia</Link></p>
        <Link href="/" className="mt-2 inline-block text-sm text-ink-dim">Continue as Guest</Link>
      </>}
    </div>
  );
}
