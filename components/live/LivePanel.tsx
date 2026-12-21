"use client";
import { useCallback, useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Live = { id: string; title: string; youtube_id: string };
const videoId = (url: string) => url.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|embed)\/)([\w-]{11})/)?.[1];
const field = "w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink";

// studio=true: fomu ya kuanza na kusimamisha; false: watazamaji tu.
export default function LivePanel({ studio = false }: { studio?: boolean }) {
  const [live, setLive] = useState<Live | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    const db = getBrowserClient();
    const { data } = await db.from("live_sessions").select("id,title,youtube_id").is("ended_at", null).maybeSingle();
    setLive(data as Live | null);
    if (studio) setAllowed((await db.rpc("can_stream")).data === true);
  }, [studio]);
  useEffect(() => { void load(); const i = setInterval(load, 20000); return () => clearInterval(i); }, [load]);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    const youtube_id = videoId(url);
    if (!title.trim() || !youtube_id) return setError("Weka kichwa na link sahihi ya YouTube.");
    const { error } = await getBrowserClient().from("live_sessions").insert({ title: title.trim(), youtube_id });
    setError(error ? "Imeshindikana. Labda kuna live nyingine inaendelea." : "");
    await load();
  }
  async function stop() {
    const { data } = await getBrowserClient().from("live_sessions").update({ ended_at: new Date().toISOString() }).eq("id", live!.id).select();
    setError(data?.length ? "" : "Huwezi kusimamisha live hii.");
    await load();
  }

  return (
    <div className="space-y-4">
      {live ? (
        <>
          <h2 className="font-display text-xl">{live.title}</h2>
          <iframe className="aspect-video w-full rounded-xl" src={`https://www.youtube-nocookie.com/embed/${live.youtube_id}`} title={live.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </>
      ) : <p className="rounded-xl border border-white/10 p-8 text-center text-sm text-ink-dim">Hakuna matangazo ya live kwa sasa.</p>}
      {studio && !allowed && <p className="text-sm text-amber-200">Huna ruhusa ya live. <a href="/login?next=/studio" className="underline">Ingia</a> au muombe admin.</p>}
      {studio && allowed && (live ? <button onClick={stop} className="rounded-lg bg-red-600 px-4 py-2 text-sm">Simamisha live</button> : (
        <form onSubmit={start} className="space-y-3">
          <input aria-label="Kichwa cha tukio" placeholder="Kichwa cha tukio" value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
          <input aria-label="Link ya YouTube Live" placeholder="Link ya YouTube Live" value={url} onChange={(e) => setUrl(e.target.value)} className={field} />
          <button className="rounded-lg bg-emerald px-4 py-2 text-sm">Anza live</button>
        </form>
      ))}
      <p role="alert" className="text-sm text-red-300">{error}</p>
    </div>
  );
}
