"use client";
import { Play, Pause } from "lucide-react";
import type { AudioTrack } from "@/types";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { useLanguage } from "@/hooks/useLanguage";
import { formatTime } from "@/lib/utils";

import FavButton from "@/components/user/FavButton";

export default function AudioCard({ track, queue }: { track: AudioTrack; queue: AudioTrack[] }) {
  const p = useAudioPlayer();
  const { t } = useLanguage();
  const active = p.current?.id === track.id;
  const playing = active && p.status === "playing";
  return (
    <li className={`glass flex items-center gap-3 rounded-xl p-3 ${active ? "border-emerald/60" : ""}`}>
      <button onClick={() => (playing ? p.toggle() : active ? p.toggle() : p.playTrack(track, queue))} aria-label={`${playing ? t.common.pause : t.common.play}: ${track.title}`} className="rounded-full bg-emerald p-2.5 text-obsidian-950 hover:bg-emerald-glow">
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm">{track.title}</p>
        <p className="text-xs text-ink-dim">{formatTime(track.durationSec)}{track.src === null && `, ${t.common.sample}`}</p>
      </div>
      <FavButton id={track.id} title={track.title} href="/audios" />
    </li>
  );
}
