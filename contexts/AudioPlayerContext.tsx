"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { AudioTrack } from "@/types";
import { resolveMedia } from "@/lib/services/mediaService";
import { saveHistory } from "@/lib/userData";
import { useAuth } from "./AuthContext";
import { useLock } from "./LockContext";

export const PREVIEW_SECONDS = 30;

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
  const { user, isGuest } = useAuth();
  const { guard } = useLock();
  const saved = useRef(0);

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

  const locked = useCallback((track: AudioTrack, list: AudioTrack[]) => {
    const first = list.find((t) => t.series === track.series);
    return isGuest && !!first && first.id !== track.id && guard("listen");
  }, [isGuest, guard]);

  const playTrack = useCallback((track: AudioTrack, q?: AudioTrack[]) => {
    if (locked(track, q ?? queue)) return;
    if (q) setQueue(q); else setQueue((old) => (old.some((t) => t.id === track.id) ? old : [track]));
    load(track);
  }, [load, locked, queue]);

  const step = useCallback((dir: 1 | -1) => {
    if (!current) return;
    const i = queue.findIndex((t) => t.id === current.id);
    const n = queue[i + dir];
    if (n && !locked(n, queue)) load(n);
  }, [current, queue, load, locked]);

  const toggle = useCallback(() => {
    const el = ref.current;
    if (!el || !current || status === "unavailable") return;
    if (el.paused && isGuest && el.currentTime >= PREVIEW_SECONDS) { guard("listen"); return; }
    if (el.paused) el.play().catch(() => setStatus("error")); else el.pause();
  }, [current, status, isGuest, guard]);

  const seek = useCallback((t: number) => {
    if (!ref.current) return;
    if (isGuest && t >= PREVIEW_SECONDS) { guard("listen"); return; }
    ref.current.currentTime = t; setTime(t);
  }, [isGuest, guard]);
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
        onTimeUpdate={(e) => {
          const el = e.currentTarget, s = el.currentTime;
          if (isGuest && s >= PREVIEW_SECONDS) {
            if (!el.paused) { el.pause(); el.currentTime = PREVIEW_SECONDS; setTime(PREVIEW_SECONDS); guard("listen"); }
            return;
          }
          setTime(s);
          if (!current || s <= 0 || !user) return;
          try { localStorage.setItem(`pos:${current.id}`, String(s)); } catch {}
          if (Math.abs(s - saved.current) >= 5) {
            saved.current = s;
            saveHistory(user.id, { id: current.id, kind: "audio", title: current.title, href: `/audios/${encodeURIComponent(current.series)}`, pos: s, duration: el.duration || current.durationSec });
          }
        }}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration)) setDuration(el.duration);
          if (user) try { const s = Number(localStorage.getItem(`pos:${current?.id}`)); if (s && s < el.duration - 5) el.currentTime = s; } catch {}
        }}
        onError={() => current && current.src && setStatus("error")}
        onEnded={() => {
          const i = current ? queue.findIndex((t) => t.id === current.id) : -1;
          if (queue[i + 1] && !locked(queue[i + 1], queue)) load(queue[i + 1]); else setStatus("ended");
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
