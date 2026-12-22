"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Info, Play, Volume2, VolumeX } from "lucide-react";
import type { VideoItem } from "@/types";
import VideoCard from "@/components/media/VideoCard";

const youtubeId = (src?: string | null) => src?.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|embed|shorts)\/)([\w-]{11})/)?.[1];

export function Trailer({ video, onPlay, onInfo }: { video: VideoItem; onPlay: () => void; onInfo: () => void }) {
  const yt = youtubeId(video.src);
  const player = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [isMuted, setMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [pop, setPop] = useState(false);
  const yts = (func: string, args: number[] = []) => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  function sound(muted: boolean, level = volume) {
    setMuted(muted);
    setVolume(level);
    if (yt) { yts(muted ? "mute" : "unMute"); yts("setVolume", [level * 100]); yts("playVideo"); }
    else if (player.current) { player.current.muted = muted; player.current.volume = level; void player.current.play().catch(() => setMuted(true)); }
    if (isMuted && !muted) { setPop(true); setTimeout(() => setPop(false), 1500); }
  }
  return (
    <section className="relative mb-8 aspect-[4/5] overflow-hidden rounded-3xl bg-obsidian-900 sm:aspect-video">
      {yt ? <iframe ref={frame} title={video.title} tabIndex={-1} allow="autoplay" className="pointer-events-none absolute inset-0 h-full w-full scale-125" src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&controls=0&loop=1&playlist=${yt}&playsinline=1&enablejsapi=1`} />
        : video.src ? <video ref={player} src={video.src} poster={video.thumbnail ?? undefined} autoPlay muted loop playsInline className="h-full w-full object-cover" /> : null}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-obsidian-950 via-transparent p-5 pb-20 sm:p-10">
        <h2 className="font-display text-3xl sm:text-5xl">{video.title}</h2>
        <p className="mt-2 line-clamp-2 max-w-xl text-sm text-ink-dim">{video.description}</p>
        <div className="mt-4 flex gap-3">
          <button onClick={onPlay} className="flex items-center gap-2 rounded-lg bg-emerald px-6 py-3 font-semibold text-obsidian-950 shadow-glow"><Play size={18} fill="currentColor" /> Play</button>
          <button onClick={onInfo} className="flex items-center gap-2 rounded-lg bg-white/20 px-5 py-3 backdrop-blur"><Info size={18} /> More Info</button>
        </div>
      </div>
      {isMuted && <button onClick={() => sound(false)} className="absolute left-1/2 top-6 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-emerald bg-black/70 px-6 py-4 text-base font-semibold shadow-glow backdrop-blur"><VolumeX /> Tap for Sound</button>}
      {pop && <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="pointer-events-none absolute inset-x-0 top-6 mx-auto flex w-fit items-center gap-2 rounded-full bg-emerald px-5 py-3 font-semibold text-obsidian-950"><Volume2 /> Sound On</motion.p>}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/60 p-2">
        {!isMuted && <input type="range" min={0} max={1} step={0.05} value={volume} aria-label="Volume" onChange={(e) => sound(false, Number(e.target.value))} className="w-24 accent-emerald" />}
        <button onClick={() => sound(!isMuted)} aria-label={isMuted ? "Unmute" : "Mute"} className="p-2">{isMuted ? <VolumeX /> : <Volume2 />}</button>
      </div>
    </section>
  );
}

export function FullVideo({ video }: { video: VideoItem }) {
  const yt = youtubeId(video.src);
  if (yt) return <iframe title={video.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="aspect-video w-full rounded-xl" src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&playsinline=1`} />;
  return video.src ? <video src={video.src} poster={video.thumbnail ?? undefined} controls autoPlay playsInline className="aspect-video w-full rounded-xl bg-black" /> : null;
}

export function Row({ items, onSelect }: { items: VideoItem[]; onSelect: (v: VideoItem) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const i = setInterval(() => {
      const el = ref.current;
      if (!el || paused.current) return;
      // In Arabic (RTL) scrollLeft counts downwards from 0.
      const rtl = getComputedStyle(el).direction === "rtl";
      if (Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 2) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: rtl ? -1 : 1 });
    }, 40);
    return () => clearInterval(i);
  }, []);
  const hold = (v: boolean) => () => { paused.current = v; };
  return (
    <div ref={ref} onMouseEnter={hold(true)} onMouseLeave={hold(false)} onTouchStart={hold(true)} onTouchEnd={() => setTimeout(hold(false), 3000)} onTouchCancel={hold(false)} className="flex gap-4 overflow-x-auto px-2 py-4">
      {items.map((v) => <div key={v.id} className="shrink-0 rounded-xl transition duration-300 hover:z-10 hover:scale-110 hover:shadow-glow"><VideoCard video={v} onSelect={onSelect} /></div>)}
    </div>
  );
}
