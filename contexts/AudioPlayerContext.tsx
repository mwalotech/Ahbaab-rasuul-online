"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { AudioTrack } from "@/types";
import { resolveMedia } from "@/lib/services/mediaService";

export type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "ended" | "error" | "unavailable";

interface PlayerValue {
  queue: AudioTrack[]; current: AudioTrack | null; status: PlayerStatus;
  time: number; duration: number; volume: number; muted: boolean;
  playTrack: (track: AudioTrack, queue?: AudioTrack[]) => void;
  toggle: () => void; next: () => void; previous: () => void;
  seek: (t: number) => void; setVolume: (v: number) => void; toggleMute: () => void; stop: () => void;
}
const Ctx = createContext<PlayerValue | null>(null);

// Single <audio> element for the whole app. Provider lives in the root layout.
export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<AudioTrack[]>([]);
  const [current, setCurrent] = useState<AudioTrack | null>(null);
  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);

  const load = useCallback((track: AudioTrack) => {
    const el = ref.current;
    if (!el) return;
    setCurrent(track); setTime(0); setDuration(track.durationSec);
    const media = resolveMedia(track.src);
    if (media.status === "unavailable") { el.removeAttribute("src"); el.load(); setStatus("unavailable"); return; }
    setStatus("loading");
    el.src = media.url;
    el.play().catch(() => setStatus("error"));
  }, []);

  const playTrack = useCallback((track: AudioTrack, q?: AudioTrack[]) => {
    if (q) setQueue(q); else setQueue((old) => (old.some((t) => t.id === track.id) ? old : [track]));
    load(track);
  }, [load]);

  const step = useCallback((dir: 1 | -1) => {
    if (!current) return;
    const i = queue.findIndex((t) => t.id === current.id);
    const n = queue[i + dir];
    if (n) load(n);
  }, [current, queue, load]);

  const toggle = useCallback(() => {
    const el = ref.current;
    if (!el || !current || status === "unavailable") return;
    if (el.paused) el.play().catch(() => setStatus("error")); else el.pause();
  }, [current, status]);

  const seek = useCallback((t: number) => { if (ref.current) { ref.current.currentTime = t; setTime(t); } }, []);
  const setVolume = useCallback((v: number) => { setVolumeState(v); if (ref.current) ref.current.volume = v; }, []);
  const toggleMute = useCallback(() => setMuted((m) => { if (ref.current) ref.current.muted = !m; return !m; }), []);
  const stop = useCallback(() => {
    const el = ref.current;
    if (el) { el.pause(); el.removeAttribute("src"); el.load(); }
    setCurrent(null); setStatus("idle"); setTime(0);
  }, []);

  useEffect(() => { if (ref.current) ref.current.volume = 0.8; }, []);

  const value = useMemo<PlayerValue>(() => ({
    queue, current, status, time, duration, volume, muted,
    playTrack, toggle, next: () => step(1), previous: () => step(-1), seek, setVolume, toggleMute, stop,
  }), [queue, current, status, time, duration, volume, muted, playTrack, toggle, step, seek, setVolume, toggleMute, stop]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <audio
        ref={ref}
        preload="none"
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus((s) => (s === "playing" ? "paused" : s))}
        onWaiting={() => setStatus("loading")}
        onTimeUpdate={(e) => { const s = e.currentTarget.currentTime; setTime(s); if (current && s > 0) try { localStorage.setItem(`pos:${current.id}`, String(s)); } catch {} }}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration)) setDuration(el.duration);
          try { const s = Number(localStorage.getItem(`pos:${current?.id}`)); if (s && s < el.duration - 5) el.currentTime = s; } catch {}
        }}
        onError={() => current && current.src && setStatus("error")}
        onEnded={() => {
          const i = current ? queue.findIndex((t) => t.id === current.id) : -1;
          if (queue[i + 1]) load(queue[i + 1]); else setStatus("ended");
        }}
      />
    </Ctx.Provider>
  );
}

export function useAudioPlayerContext(): PlayerValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAudioPlayer must be used inside AudioPlayerProvider");
  return ctx;
}
