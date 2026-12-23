"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLock } from "@/contexts/LockContext";
import { useLiveInfo } from "@/lib/useLiveInfo";

export default function LiveBanner() {
  const { live, next } = useLiveInfo();
  const { guard } = useLock();
  const [now, setNow] = useState(Date.now());
  const [note, setNote] = useState("");
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  const start = next ? new Date(next.starts_at).getTime() : 0;
  const today = next && new Date(start).toDateString() === new Date(now).toDateString() && start > now;
  if (!live && !today) return null;
  const s = Math.max(0, Math.floor((start - now) / 1000));
  async function remind() {
    if (guard("notify")) return;
    try {
      if ((await Notification.requestPermission()) !== "granted") return setNote("Arifa zimekataliwa.");
      await navigator.serviceWorker.register("/sw.js");
      setTimeout(async () => (await navigator.serviceWorker.ready).showNotification("Live imeanza", { body: next!.title }), Math.max(0, start - Date.now()));
      setNote("Utakumbushwa ukiwa umeacha site wazi.");
    } catch { setNote("Simu hii haikubali arifa."); }
  }
  return (
    <section aria-label="Live Session" className="flex flex-wrap items-center gap-3 rounded-3xl border border-emerald bg-emerald-deep/40 p-5 shadow-glow">
      <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-bold">{live ? "LIVE" : "TODAY"}</span>
      <p className="min-w-0 flex-1 font-display text-lg">{live ? live.title : next!.title}
        {!live && <span className="block text-sm tabular-nums text-emerald-glow">Starts in {Math.floor(s / 3600)}h {Math.floor(s / 60) % 60}m {s % 60}s</span>}</p>
      {live ? <Link href="/live-session" className="btn-primary">Watch now</Link> : <button onClick={remind} className="btn-primary">Set reminder</button>}
      {note && <p role="status" className="w-full text-sm">{note}</p>}
    </section>
  );
}
