"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Fav = { item_id: string; title: string; href: string };

export default function FavoritesPage() {
  const [items, setItems] = useState<Fav[]>([]);
  const load = useCallback(async () => {
    if (isSupabaseConfigured) setItems(((await getBrowserClient().from("favorites").select("*")).data ?? []) as Fav[]);
  }, []);
  useEffect(() => { void load(); }, [load]);
  return (
    <div>
      <h1 className="page-title mb-6">Vipendwa vyangu</h1>
      {!items.length && <p className="text-sm text-ink-dim">Hakuna bado. <Link href="/login?next=/favorites" className="text-gold">Ingia</Link> kuona ulivyohifadhi.</p>}
      <ul className="space-y-2">{items.map((f) => (
        <li key={f.item_id} className="flex justify-between gap-3 text-sm"><Link href={f.href}>{f.title}</Link>
          <button className="text-red-300" onClick={async () => { await getBrowserClient().from("favorites").delete().eq("item_id", f.item_id); await load(); }}>Ondoa</button></li>
      ))}</ul>
    </div>
  );
}
