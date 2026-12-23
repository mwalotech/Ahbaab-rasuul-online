"use client";
import { useEffect, useRef, useState } from "react";
import type { VideoItem } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import { useLock } from "@/contexts/LockContext";
import LockOverlay from "@/components/auth/LockOverlay";
import { PREVIEW_SECONDS } from "@/contexts/AudioPlayerContext";
import { read, saveHistory, type HistoryItem } from "@/lib/userData";

export const youtubeId = (src?: string | null) => src?.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|embed|shorts)\/)([\w-]{11})/)?.[1];

type YTPlayer = { getCurrentTime: () => number; getDuration: () => number; pauseVideo: () => void; seekTo: (s: number, a: boolean) => void; destroy: () => void };
type YTApi = { Player: new (el: HTMLElement, o: object) => YTPlayer };
let api: Promise<YTApi> | null = null;
function loadYouTube() {
  return (api ??= new Promise<YTApi>((resolve, reject) => {
    const w = window as unknown as { YT?: YTApi; onYouTubeIframeAPIReady?: () => void };
    if (w.YT?.Player) return resolve(w.YT);
    w.onYouTubeIframeAPIReady = () => resolve(w.YT!);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => { api = null; reject(new Error("youtube")); };
    document.head.appendChild(s);
  }));
}

// Plays one video. Guests get 30 seconds; members resume where they stopped.
export default function VideoStage({ video }: { video: VideoItem }) {
  const { user, isGuest, loading } = useAuth();
  const { guard } = useLock();
  const [locked, setLocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const native = useRef<HTMLVideoElement>(null);
  const last = useRef(0);
  const yt = youtubeId(video.src);

  const tick = useRef<(pos: number, duration: number, stop: () => void) => void>(() => {});
  tick.current = (pos, duration, stop) => {
    if (isGuest && pos >= PREVIEW_SECONDS) { stop(); if (!locked) { setLocked(true); guard("watch"); } return; }
    if (user && pos > 0 && Math.abs(pos - last.current) >= 5) {
      last.current = pos;
      saveHistory(user.id, { id: video.id, kind: "video", title: video.title, href: `/ahbaab-tv?v=${video.id}`, pos, duration });
    }
  };
  const resumeAt = () => (user ? read<HistoryItem[]>(`history:${user.id}`, []).find((h) => h.id === video.id)?.pos ?? 0 : 0);

  useEffect(() => {
    if (!yt || loading || !host.current) return;
    let player: YTPlayer | null = null, poll: ReturnType<typeof setInterval>, gone = false;
    const mount = document.createElement("div");
    host.current.appendChild(mount);
    loadYouTube().then((YT) => {
      if (gone) return;
      player = new YT.Player(mount, {
        videoId: yt, width: "100%", height: "100%", host: "https://www.youtube-nocookie.com",
        playerVars: { autoplay: 1, playsinline: 1, start: Math.floor(resumeAt()), ...(user ? {} : { fs: 0, disablekb: 1 }) },
      });
      poll = setInterval(() => {
        if (player?.getCurrentTime) tick.current(player.getCurrentTime(), player.getDuration(), () => { player!.pauseVideo(); player!.seekTo(PREVIEW_SECONDS, true); });
      }, 500);
    }).catch(() => setFailed(true));
    return () => { gone = true; clearInterval(poll); player?.destroy(); host.current?.replaceChildren(); };
  }, [yt, loading, user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!video.src) return <p className="rounded-xl border border-white/10 p-8 text-center text-sm text-ink-dim">Video bado haijawekwa.</p>;
  if (loading) return <div className="aspect-video w-full animate-pulse rounded-xl bg-white/5" />;
  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        {yt ? <div ref={host} className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />
          : <video ref={native} src={video.src} poster={video.thumbnail ?? undefined} controls={!locked} autoPlay playsInline controlsList={user ? undefined : "nodownload"} onContextMenu={user ? undefined : (e) => e.preventDefault()}
              onLoadedMetadata={(e) => { const s = resumeAt(); if (s && s < e.currentTarget.duration - 5) e.currentTarget.currentTime = s; }}
              onPlay={(e) => locked && e.currentTarget.pause()}
              onTimeUpdate={(e) => { const el = e.currentTarget; tick.current(el.currentTime, el.duration || 0, () => { el.pause(); if (el.currentTime > PREVIEW_SECONDS) el.currentTime = PREVIEW_SECONDS; }); }}
              className="h-full w-full" />}
        {locked && isGuest && <LockOverlay text="Register FREE to watch the full video" />}
        {failed && <p className="absolute inset-0 grid place-items-center text-sm text-ink-dim">Video imeshindikana kupakia. Angalia internet.</p>}
      </div>
      {isGuest && !locked && <p className="mt-2 text-xs text-emerald-glow">30s preview for guests</p>}
    </div>
  );
}
