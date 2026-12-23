"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Live = { id: string; title: string; youtube_id: string };
import Reactions from "./Reactions";
import Chat from "./Chat";
import LiveExtras from "./LiveExtras";
import { useAuth } from "@/contexts/AuthContext";
import { useLock } from "@/contexts/LockContext";

const videoId = (url: string) => url.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|embed)\/)([\w-]{11})/)?.[1];
const field = "w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink";

// studio=true: fomu ya kuanza na kusimamisha; false: watazamaji tu.
export default function LivePanel({ studio = false }: { studio?: boolean }) {
  const [live, setLive] = useState<Live | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const [watch, setWatch] = useState(false);
  const seen = useRef<string | null>(null);
  const { isGuest, isLoggedIn } = useAuth();
  const { guard } = useLock();

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    const db = getBrowserClient();
    const { data } = await db.from("live_sessions").select("id,title,youtube_id").is("ended_at", null).maybeSingle();
    setLive(data as Live | null);
    if (data && seen.current !== data.id) {
      seen.current = data.id as string;
      try {
        if (localStorage.getItem("saver") !== "1") setWatch(true);
        if (Notification.permission === "granted") (await navigator.serviceWorker.ready).showNotification("Live imeanza", { body: String(data.title) });
      } catch {}
    }
    setAllowed((await db.rpc("can_stream")).data === true);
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
          <Reactions session={live.id} />
          {watch ? <iframe className="aspect-video w-full rounded-xl" key={isLoggedIn ? "member" : "guest"} src={`https://www.youtube-nocookie.com/embed/${live.youtube_id}${isGuest ? "?autoplay=1&mute=1&controls=0&disablekb=1&playsinline=1" : ""}`} title={live.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen={!isGuest} /> : <button onClick={() => setWatch(true)} className="w-full rounded-xl border border-white/10 p-8 text-sm">Gusa kutazama (inatumia data)</button>}
          <a href={`https://wa.me/?text=${encodeURIComponent(`${live.title} https://youtu.be/${live.youtube_id}`)}`} target="_blank" rel="noreferrer" className="text-sm text-gold">Share WhatsApp</a>
        </>
      ) : <p className="rounded-xl border border-white/10 p-8 text-center text-sm text-ink-dim">Hakuna matangazo ya live kwa sasa.</p>}
      {isGuest && live && <p className="text-sm text-ink-dim">Unatazama kama Guest (bila sauti). Jisajili bure kusikia, ku-like, kuuliza na ku-comment.</p>}
      {live && <Chat session={live.id} moderator={allowed} />}
      <button className="text-sm text-gold" onClick={async () => { if (guard("notify")) return; try { await navigator.serviceWorker.register("/sw.js"); setError((await Notification.requestPermission()) === "granted" ? "" : "Arifa zimekataliwa."); } catch { setError("Simu hii haikubali arifa."); } }}>Follow (arifa za live)</button>
      {studio && !allowed && <p className="text-sm text-amber-200">Huna ruhusa ya live. <a href="/login?next=/studio" className="underline">Ingia</a> au muombe admin.</p>}
      {studio && allowed && (live ? <button onClick={stop} className="rounded-lg bg-red-600 px-4 py-2 text-sm">Simamisha live</button> : (
        <form onSubmit={start} className="space-y-3">
          <input aria-label="Kichwa cha tukio" placeholder="Kichwa cha tukio" value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
          <input aria-label="Link ya YouTube Live" placeholder="Link ya YouTube Live" value={url} onChange={(e) => setUrl(e.target.value)} className={field} />
          <button className="rounded-lg bg-emerald px-4 py-2 text-sm">Anza live</button>
        </form>
      ))}
      <p role="alert" className="text-sm text-red-300">{error}</p>
      <LiveExtras studio={studio && allowed} />
    </div>
  );
}
