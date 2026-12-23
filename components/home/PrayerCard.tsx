"use client";
import { useEffect, useState } from "react";
import { clock, PRAYERS, prayerHours } from "@/lib/prayer";

export default function PrayerCard() {
  const [now, setNow] = useState(0);
  useEffect(() => { setNow(Date.now()); const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  if (!now) return null;
  // Work in Dar es Salaam time whatever the visitor's own timezone is.
  const local = new Date(now + 3 * 3600e3);
  const hours = prayerHours(local.getUTCFullYear(), local.getUTCMonth() + 1, local.getUTCDate());
  const nowH = local.getUTCHours() + local.getUTCMinutes() / 60 + local.getUTCSeconds() / 3600;
  let next = hours.findIndex((h) => h > nowH);
  let left: number;
  if (next < 0) {
    const t = new Date(local.getTime() + 86400e3);
    next = 0;
    left = 24 - nowH + prayerHours(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate())[0];
  } else left = hours[next] - nowH;
  const s = Math.floor(left * 3600);
  return (
    <section aria-label="Prayer Times" className="glass rounded-3xl border border-white/10 p-5">
      <h2 className="font-display text-xl">Prayer Times · Dar es Salaam</h2>
      <p className="mt-1 text-sm text-emerald-glow">{PRAYERS[next]} in <span className="tabular-nums">{Math.floor(s / 3600)}h {Math.floor(s / 60) % 60}m {s % 60}s</span></p>
      <ul className="mt-3 space-y-1">
        {PRAYERS.map((p, i) => <li key={p} aria-current={i === next ? "time" : undefined} className={`flex justify-between rounded-lg px-3 py-2 text-sm ${i === next ? "bg-emerald font-semibold text-obsidian-950" : "bg-white/5"}`}><span>{p}</span><span className="tabular-nums">{clock(hours[i])}</span></li>)}
      </ul>
      <p className="mt-2 text-xs text-ink-dim">Makadirio. Fuata adhana ya msikiti wako.</p>
    </section>
  );
}
