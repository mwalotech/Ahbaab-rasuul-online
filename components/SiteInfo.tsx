"use client";
import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const FIELDS = { about: "Kuhusu sisi", mission: "Dhamira", values: "Maadili", phone: "Simu", email: "Email", address: "Anwani", social: "Mitandao ya kijamii" };
type Info = Partial<Record<keyof typeof FIELDS, string>>;

export default function SiteInfo({ keys, edit = false }: { keys?: (keyof Info)[]; edit?: boolean }) {
  const [info, setInfo] = useState<Info>({});
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    void getBrowserClient().from("site_settings").select("data").eq("id", 1).maybeSingle()
      .then(({ data, error }: { data: { data: Info } | null; error: unknown }) => {
        if (error) return setNote("Taarifa hazikupakia.");
        setInfo(data?.data ?? {}); setReady(true);
      });
  }, []);
  const all = keys ?? (Object.keys(FIELDS) as (keyof Info)[]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await getBrowserClient().from("site_settings").upsert({ id: 1, data: info });
    setNote(error ? "Imeshindikana. Umeendesha settings.sql?" : "Imehifadhiwa.");
  }

  if (!edit) return (
    <div className="space-y-5">
      {all.filter((k) => info[k]).map((k) => (
        <section key={k}><h2 className="font-display text-lg">{FIELDS[k]}</h2><p className="mt-1 whitespace-pre-line text-sm text-ink-dim">{info[k]}</p></section>
      ))}
    </div>
  );
  return (
    <form onSubmit={save} className="space-y-3">
      {all.map((k) => (
        <label key={k} className="block text-sm text-ink-dim">{FIELDS[k]}
          <textarea rows={k === "about" ? 4 : 2} value={info[k] ?? ""} onChange={(e) => setInfo({ ...info, [k]: e.target.value })} className="mt-1 w-full rounded-lg border border-white/15 bg-obsidian-900/70 p-2 text-ink" />
        </label>
      ))}
      <button disabled={!ready} className="rounded-lg bg-emerald px-4 py-2 text-sm text-obsidian-950">Hifadhi</button>
      <p role="status" className="text-sm text-amber-200">{note}</p>
    </form>
  );
}
