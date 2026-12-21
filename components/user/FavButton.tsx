"use client";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function FavButton({ id, title, href }: { id: string; title: string; href: string }) {
  const [label, setLabel] = useState("♡ Hifadhi");
  if (!isSupabaseConfigured) return null;
  async function save() {
    const { error } = await getBrowserClient().from("favorites").upsert({ item_id: id, title, href }, { onConflict: "user_id,item_id", ignoreDuplicates: true });
    setLabel(error ? "Ingia kwanza" : "♥ Imehifadhiwa");
  }
  return <button onClick={save} className="shrink-0 py-1 text-xs text-gold">{label}</button>;
}
