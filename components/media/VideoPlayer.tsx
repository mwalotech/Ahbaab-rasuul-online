"use client";
import { useState } from "react";
import type { VideoItem } from "@/types";
import { resolveMedia } from "@/lib/services/mediaService";
import { useLanguage } from "@/hooks/useLanguage";
import Skeleton from "@/components/ui/Skeleton";

import FavButton from "@/components/user/FavButton";

const saver = () => { try { return localStorage.getItem("saver") === "1"; } catch { return false; } };

export default function VideoPlayer({ video }: { video: VideoItem }) {
  return <div><Player key={video.id} video={video} /><FavButton key={video.id + "f"} id={video.id} title={video.title} href="/ahbaab-tv" /></div>;
}

function Player({ video }: { video: VideoItem }) {
  const { t } = useLanguage();
  const media = resolveMedia(video.src);
  const [state, setState] = useState<"loading" | "ready" | "error">(() => (saver() ? "ready" : "loading"));

  const yt = video.src?.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|embed|shorts)\/)([\w-]{11})/)?.[1];
  if (yt) return <iframe className="aspect-video w-full rounded-xl" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={video.title} allow="encrypted-media; picture-in-picture" allowFullScreen />;

  if (media.status === "unavailable" || state === "error") {
    return <div role="alert" className="flex aspect-video items-center justify-center rounded-xl border border-white/10 bg-obsidian-900 p-6 text-center text-sm text-ink-dim">{t.tv.unavailable} {t.common.unavailable}</div>;
  }
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
      {state === "loading" && <Skeleton className="absolute inset-0 h-full" />}
      <video key={media.url} controls preload={saver() ? "none" : "metadata"} className="h-full w-full" onLoadedData={() => setState("ready")}
        onLoadedMetadata={(e) => { try { e.currentTarget.currentTime = Number(localStorage.getItem(`pos:${video.id}`)) || 0; } catch {} }}
        onTimeUpdate={(e) => { try { localStorage.setItem(`pos:${video.id}`, String(e.currentTarget.ended ? 0 : e.currentTarget.currentTime)); } catch {} }} onError={() => setState("error")} aria-label={video.title}>
        <source src={media.url} />
      </video>
    </div>
  );
}
