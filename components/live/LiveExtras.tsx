"use client";
import { useCallback, useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Ev = { id: string; title: string; starts_at: string };
type Past = { id: string; title: string; youtube_id: string; started_at: string };
const field = "rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2 text-sm text-ink";

function left(iso: string, now: number) {
  const s = Math.floor((new Date(iso).getTime() - now) / 1000);
  if (s <= 0) return "Inaanza muda wowote";
  return `Siku ${Math.floor(s / 86400)}, saa ${Math.floor(s / 3600) % 24}, dk ${Math.floor(s / 60) % 60}`;
}

export default function LiveExtras({ studio = false }: { studio?: boolean }) {
  const [events, setEvents] = useState<Ev[]>([]);
  const [past, setPast] = useState<Past[]>([]);
  const [title, setTitle] = useState("");
  const [when, setWhen] = useState("");
  const [error, setError] = useState("");
  const [now, setNow] = useState(Date.now());

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    const db = getBrowserClient();
    const since = new Date(Date.now() - 3 * 3600e3).toISOString();
    const [e, p] = await Promise.all([
      db.from("live_events").select("*").gte("starts_at", since).order("starts_at").limit(10),
      db.from("live_sessions").select("id,title,youtube_id,started_at").not("ended_at", "is", null).order("started_at", { ascending: false }).limit(12),
    ]);
    setEvents((e.data ?? []) as Ev[]);
    setPast((p.data ?? []) as Past[]);
  }, []);
  useEffect(() => { void load(); const i = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(i); }, [load]);

  async function add(ev: React.FormEvent) {
    ev.preventDefault();
    if (!title.trim() || !when) return setError("Weka jina na muda.");
    const { error } = await getBrowserClient().from("live_events").insert({ title: title.trim(), starts_at: new Date(when).toISOString() });
    setError(error ? "Imeshindikana kuhifadhi." : "");
    if (!error) { setTitle(""); setWhen(""); await load(); }
  }
  async function remove(id: string) {
    const { error } = await getBrowserClient().from("live_events").delete().eq("id", id);
    setError(error ? "Imeshindikana kufuta." : "");
    await load();
  }
  const share = (e: Ev) => `https://wa.me/?text=${encodeURIComponent(`${e.title}, ${new Date(e.starts_at).toLocaleString()} ${window.location.origin}/live-session`)}`;

  return (
    <div className="mt-8 space-y-6">
      <section>
        <h2 className="mb-2 font-display text-xl">Matukio yajayo</h2>
        {!events.length && <p className="text-sm text-ink-dim">Hakuna tukio lililopangwa.</p>}
        <ul className="space-y-2">
          {events.map((e) => (
            <li key={e.id} className="rounded-lg border border-white/10 p-3 text-sm">
              <p>{e.title}</p>
              <p className="text-ink-dim">{new Date(e.starts_at).toLocaleString()} · {left(e.starts_at, now)}</p>
              <a href={share(e)} target="_blank" rel="noreferrer" className="text-gold">Share WhatsApp</a>
              {studio && <button onClick={() => remove(e.id)} className="ms-4 text-red-300">Futa</button>}
            </li>
          ))}
        </ul>
        {studio && (
          <form onSubmit={add} className="mt-3 flex flex-wrap gap-2">
            <input aria-label="Jina la tukio" placeholder="Jina la tukio" value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
            <input aria-label="Tarehe na saa" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} className={field} />
            <button className="rounded-lg bg-emerald px-4 py-2 text-sm">Panga tukio</button>
          </form>
        )}
        <p role="alert" className="text-sm text-red-300">{error}</p>
      </section>
      {past.length > 0 && (
        <section>
          <h2 className="mb-2 font-display text-xl">Matangazo yaliyopita</h2>
          <ul className="space-y-1 text-sm">
            {past.map((p) => <li key={p.id}><a href={`https://youtu.be/${p.youtube_id}`} target="_blank" rel="noreferrer" className="text-gold">{p.title}</a> <span className="text-ink-faint">{new Date(p.started_at).toLocaleDateString()}</span></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
