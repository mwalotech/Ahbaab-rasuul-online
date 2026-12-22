"use client";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function ForgotPage() {
  const [note, setNote] = useState("");
  return (
    <form className="mx-auto max-w-md space-y-3" onSubmit={async (e) => {
      e.preventDefault();
      if (!isSupabaseConfigured) return setNote("Huduma hii haijawashwa bado.");
      const email = String(new FormData(e.currentTarget).get("email"));
      const { error } = await getBrowserClient().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset` });
      setNote(error ? "Imeshindikana, jaribu tena baadaye." : "Kama email imesajiliwa, utapokea link. Ifungue kwenye browser hii hii.");
    }}>
      <h1 className="page-title">Nimesahau password</h1>
      <input name="email" type="email" required aria-label="Email" placeholder="Email" className="w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink" />
      <button className="rounded-lg bg-emerald px-4 py-2 text-sm text-obsidian-950">Tuma link</button>
      <p role="status" className="text-sm text-amber-200">{note}</p>
    </form>
  );
}
