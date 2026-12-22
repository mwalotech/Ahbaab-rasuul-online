"use client";
import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import type { VideoItem } from "@/types";
import VideoCard from "@/components/media/VideoCard";

export function Trailer({ video, onPlay }: { video: VideoItem; onPlay: () => void }) {
  const yt = video.src?.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|embed|shorts)\/)([\w-]{11})/)?.[1];
  return (
    <section className="relative mb-8 aspect-[4/5] overflow-hidden rounded-3xl bg-obsidian-900 sm:aspect-video">
      {yt ? <iframe title="" tabIndex={-1} allow="autoplay" className="pointer-events-none absolute inset-0 h-full w-full scale-125" src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&controls=0&loop=1&playlist=${yt}&playsinline=1`} />
        : video.src ? <video src={video.src} poster={video.thumbnail ?? undefined} autoPlay muted loop playsInline className="h-full w-full object-cover" /> : null}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-obsidian-950 via-transparent p-5 sm:p-10">
        <h2 className="font-display text-3xl sm:text-5xl">{video.title}</h2>
        <p className="mt-2 line-clamp-2 max-w-xl text-sm text-ink-dim">{video.description}</p>
        <button onClick={onPlay} className="mt-4 flex w-fit items-center gap-2 rounded-lg bg-emerald px-6 py-3 font-semibold text-obsidian-950 shadow-glow"><Play size={18} fill="currentColor" /> Play</button>
      </div>
    </section>
  );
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
