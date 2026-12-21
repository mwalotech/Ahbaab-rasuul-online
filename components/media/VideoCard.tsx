"use client";
import { Play } from "lucide-react";
import type { VideoItem } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import { catLabel } from "@/lib/utils";

export default function VideoCard({ video, onSelect }: { video: VideoItem; onSelect: (v: VideoItem) => void }) {
  const { t } = useLanguage();
  return (
    <button onClick={() => onSelect(video)} className="glass group w-64 shrink-0 snap-start overflow-hidden rounded-xl text-start transition-colors hover:border-emerald/50">
      <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-obsidian-700 to-obsidian-950">
        {video.thumbnail && <img src={video.thumbnail} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        <Play className="relative text-emerald-glow/80 transition-transform group-hover:scale-110" size={30} aria-hidden />
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm font-medium">{video.title}</h3>
        <p className="mt-0.5 text-xs text-ink-dim">{catLabel(t.categories, video.category)}, {video.durationMin} {t.common.minutes}</p>
      </div>
    </button>
  );
}
