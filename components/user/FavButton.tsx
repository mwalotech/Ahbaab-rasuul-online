"use client";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useLock } from "@/contexts/LockContext";

export default function FavButton({ id, title, href, label = "♡ My List" }: { id: string; title: string; href: string; label?: string }) {
  const [state, setState] = useState<"idle" | "saved" | "failed">("idle");
  const { guard } = useLock();
  if (!isSupabaseConfigured) return null;
  async function save() {
    if (guard("save")) return;
    const { error } = await getBrowserClient().from("favorites").upsert({ item_id: id, title, href }, { onConflict: "user_id,item_id", ignoreDuplicates: true });
    setState(error ? "failed" : "saved");
  }
  return <button onClick={save} className="shrink-0 py-1 text-xs text-gold">{state === "saved" ? "♥ Saved" : state === "failed" ? "Try again" : label}</button>;
}
