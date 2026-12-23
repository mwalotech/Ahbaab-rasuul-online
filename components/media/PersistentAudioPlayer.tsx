"use client";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X } from "lucide-react";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { useLanguage } from "@/hooks/useLanguage";
import { formatTime } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

export default function PersistentAudioPlayer() {
  const p = useAudioPlayer();
  const { t } = useLanguage();
  const { isGuest } = useAuth();
  if (!p.current) return null;

  const playing = p.status === "playing";
  const msg = p.status === "loading" ? t.player.loading : p.status === "error" ? t.player.error : p.status === "unavailable" ? t.common.unavailable : p.status === "ended" ? t.player.ended : null;
  const btn = "rounded-full p-2 hover:bg-white/10 disabled:opacity-40";

  return (
    <section aria-label={t.player.label} className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-obsidian-900/95 backdrop-blur-md">
      <div className="container-page flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
        <div aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald to-emerald-deep font-display text-lg">{p.current.series.charAt(0)}</div>
        <div className="min-w-0 flex-1 basis-40">
          <p className="truncate text-sm">{p.current.title}</p>
          {isGuest && <p className="text-xs text-emerald-glow">30s preview</p>}
          {msg && <p role="status" className="truncate text-xs text-ink-dim">{msg}</p>}
        </div>
        <div className="flex items-center">
          <button className={btn} onClick={p.previous} aria-label={t.player.previous}><SkipBack size={18} /></button>
          <button className="rounded-full bg-emerald p-2.5 text-obsidian-950 hover:bg-emerald-glow disabled:opacity-40" onClick={p.toggle} disabled={p.status === "unavailable"} aria-label={playing ? t.player.pause : t.player.play}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button className={btn} onClick={p.next} aria-label={t.player.next}><SkipForward size={18} /></button>
        </div>
        <div className="order-last flex w-full items-center gap-2 text-xs text-ink-dim sm:order-none sm:w-auto sm:flex-1">
          <span className="tabular-nums">{formatTime(p.time)}</span>
          <input type="range" min={0} max={p.duration || 0} step={1} value={Math.min(p.time, p.duration || 0)} onChange={(e) => p.seek(Number(e.target.value))} aria-label={t.player.seek} className="h-1 flex-1 accent-emerald" disabled={p.status === "unavailable"} />
          <span className="tabular-nums">{formatTime(p.duration)}</span>
        </div>
        <div className="hidden items-center gap-1 md:flex">
          <button className={btn} onClick={p.toggleMute} aria-label={p.muted ? t.player.unmute : t.player.mute}>{p.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
          <input type="range" min={0} max={1} step={0.05} value={p.volume} onChange={(e) => p.setVolume(Number(e.target.value))} aria-label={t.player.volume} className="h-1 w-20 accent-emerald" />
        </div>
        <button className={btn} onClick={p.stop} aria-label={t.player.close}><X size={18} /></button>
      </div>
    </section>
  );
}
