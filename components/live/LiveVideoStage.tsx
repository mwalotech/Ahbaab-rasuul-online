"use client";
import { useLanguage } from "@/hooks/useLanguage";
import type { LiveStatus } from "@/types";

const dot: Record<LiveStatus, string> = { offline: "bg-ink-faint", connecting: "bg-amber-400 animate-pulse", live: "bg-red-500", ended: "bg-ink-faint" };

export default function LiveVideoStage({ status, viewers, onStart, onStop }: { status: LiveStatus; viewers: number; onStart: () => void; onStop: () => void }) {
  const { t } = useLanguage();
  const running = status === "live" || status === "connecting";
  return (
    <div>
      <div className="relative flex aspect-video items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-obsidian-800 to-obsidian-950">
        <p className="px-6 text-center text-sm text-ink-dim">{status === "live" ? t.live.demoBanner : t.live.noStream}</p>
        <div className="absolute start-3 top-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs" role="status">
          <span className={`h-2 w-2 rounded-full ${dot[status]}`} aria-hidden />{t.live[status]}
        </div>
        {status === "live" && <div className="absolute end-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs">{viewers} {t.live.viewers}</div>}
      </div>
      <button onClick={running ? onStop : onStart} className="mt-3 rounded-lg border border-white/15 px-4 py-2 text-sm hover:bg-white/10">{running ? t.live.stop : t.live.start}</button>
    </div>
  );
}
