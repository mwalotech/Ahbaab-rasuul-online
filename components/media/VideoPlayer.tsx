"use client";
import { useState } from "react";
import type { VideoItem } from "@/types";
import { resolveMedia } from "@/lib/services/mediaService";
import { useLanguage } from "@/hooks/useLanguage";
import Skeleton from "@/components/ui/Skeleton";

export default function VideoPlayer({ video }: { video: VideoItem }) {
  const { t } = useLanguage();
  const media = resolveMedia(video.src);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  if (media.status === "unavailable" || state === "error") {
    return <div role="alert" className="flex aspect-video items-center justify-center rounded-xl border border-white/10 bg-obsidian-900 p-6 text-center text-sm text-ink-dim">{t.tv.unavailable} {t.common.unavailable}</div>;
  }
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
      {state === "loading" && <Skeleton className="absolute inset-0 h-full" />}
      <video key={media.url} controls preload="metadata" className="h-full w-full" onLoadedData={() => setState("ready")} onError={() => setState("error")} aria-label={video.title}>
        <source src={media.url} />
      </video>
    </div>
  );
}
