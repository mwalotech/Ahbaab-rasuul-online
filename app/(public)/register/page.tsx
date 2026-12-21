"use client";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function RegisterPage() {
  const [note, setNote] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isSupabaseConfigured) return setNote("Usajili haujawashwa bado.");
    const f = new FormData(e.currentTarget);
    const { error } = await getBrowserClient().auth.signUp({ email: String(f.get("email")), password: String(f.get("password")) });
    setNote(error ? "Imeshindikana kusajili." : "Angalia email yako kuthibitisha, kisha ingia.");
  }
  const field = "w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink";
  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3">
      <h1 className="page-title">Jisajili</h1>
      <input name="email" type="email" required aria-label="Email" placeholder="Email" className={field} />
      <input name="password" type="password" required minLength={8} aria-label="Password" placeholder="Password (herufi 8+)" className={field} />
      <button className="rounded-lg bg-emerald px-4 py-2 text-sm">Jisajili</button>
      <p role="status" className="text-sm text-amber-200">{note}</p>
    </form>
  );
}
