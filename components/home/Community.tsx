"use client";
import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Weka hapa maneno HALISI ya wanafunzi (kwa ruhusa yao). Sehemu inajificha ikiwa tupu.
export const TESTIMONIALS: { name: string; quote: string }[] = [];

export default function Community() {
  const [members, setMembers] = useState(0);
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    void getBrowserClient().rpc("member_count").then((r: { data: unknown }) => setMembers(Number(r.data) || 0));
  }, []);
  if (members < 10 && !TESTIMONIALS.length) return null;
  return (
    <section aria-label="Community" className="text-center">
      {members >= 10 && <p className="font-display text-2xl">Join {members.toLocaleString("en")} learners</p>}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.slice(0, 3).map((t) => <figure key={t.name} className="glass rounded-2xl border border-white/10 p-4"><blockquote className="text-sm">“{t.quote}”</blockquote><figcaption className="mt-2 text-xs text-emerald-glow">{t.name}</figcaption></figure>)}
      </div>
    </section>
  );
}
