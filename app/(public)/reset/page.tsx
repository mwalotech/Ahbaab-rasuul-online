"use client";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function ResetPage() {
  const [note, setNote] = useState("");
  return (
    <form className="mx-auto max-w-md space-y-3" onSubmit={async (e) => {
      e.preventDefault();
      if (!isSupabaseConfigured) return setNote("Huduma hii haijawashwa bado.");
      const password = String(new FormData(e.currentTarget).get("password"));
      const { error } = await getBrowserClient().auth.updateUser({ password });
      setNote(error ? "Imeshindikana. Omba link mpya." : "Password imebadilishwa.");
    }}>
      <h1 className="page-title">Password mpya</h1>
      <input name="password" type="password" required minLength={8} aria-label="Password mpya" placeholder="Password mpya (herufi 8+)" className="w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink" />
      <button className="rounded-lg bg-emerald px-4 py-2 text-sm text-obsidian-950">Badilisha</button>
      <p role="status" className="text-sm text-amber-200">{note}</p>
    </form>
  );
}
