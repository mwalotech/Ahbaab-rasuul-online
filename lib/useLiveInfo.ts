"use client";
import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type LiveInfo = { live: { id: string; title: string } | null; next: { id: string; title: string; starts_at: string } | null };
export function useLiveInfo() {
  const [info, setInfo] = useState<LiveInfo>({ live: null, next: null });
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let on = true;
    const load = async () => {
      const db = getBrowserClient();
      const [a, b] = await Promise.all([
        db.from("live_sessions").select("id,title").is("ended_at", null).maybeSingle(),
        db.from("live_events").select("id,title,starts_at").gte("starts_at", new Date().toISOString()).order("starts_at").limit(1).maybeSingle(),
      ]);
      if (on) setInfo({ live: a.data as LiveInfo["live"], next: b.data as LiveInfo["next"] });
    };
    void load();
    const i = setInterval(load, 60000);
    return () => { on = false; clearInterval(i); };
  }, []);
  return info;
}
