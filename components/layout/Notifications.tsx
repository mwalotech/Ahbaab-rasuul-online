"use client";
import Link from "next/link";
import { useState } from "react";
import { Bell } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { useLiveInfo } from "@/lib/useLiveInfo";
import { useStored, write } from "@/lib/userData";

// Members only. "New" means added since the bell was last opened on this device.
export default function Notifications({ userId }: { userId: string }) {
  const { state, loading } = useContent();
  const { live, next } = useLiveInfo();
  const seen = useStored<string[] | null>(`seen:${userId}`, null);
  const [open, setOpen] = useState(false);
  const all = [
    ...(live ? [{ id: `live:${live.id}`, text: `LIVE now: ${live.title}`, href: "/live-session" }] : []),
    ...(next ? [{ id: `event:${next.id}`, text: `New Live: ${next.title}`, href: "/live-session" }] : []),
    ...state.videos.map((v) => ({ id: v.id, text: `New video: ${v.title}`, href: `/ahbaab-tv?v=${v.id}` })),
    ...state.library.map((b) => ({ id: b.id, text: `New book: ${b.title}`, href: `/library?b=${b.id}` })),
  ];
  const fresh = all.filter((i) => !seen?.includes(i.id));
  const [shown, setShown] = useState<typeof all>([]);
  return (
    <div className="relative">
      <button aria-label="Notifications" aria-expanded={open} className="relative rounded p-2 hover:bg-white/10" onClick={() => {
        if (!open && !loading) { setShown((fresh.length ? fresh : all).slice(-8).reverse()); write(`seen:${userId}`, all.map((i) => i.id)); }
        setOpen(!open);
      }}>
        <Bell size={20} />
        {fresh.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[10px]">{Math.min(fresh.length, 9)}</span>}
      </button>
      {open && (
        <ul className="fixed inset-x-3 top-20 z-50 space-y-1 rounded-2xl border border-emerald/40 bg-obsidian-950 p-3 text-sm shadow-glow sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:w-72">
          {!shown.length && <li className="text-ink-dim">Hakuna arifa.</li>}
          {shown.map((i) => <li key={i.id}><Link href={i.href} onClick={() => setOpen(false)} className="block rounded-lg p-2 hover:bg-white/10">{i.text}</Link></li>)}
        </ul>
      )}
    </div>
  );
}
