"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { useLock } from "@/contexts/LockContext";
import { getBrowserClient } from "@/lib/supabase/browser";

export default function Reactions({ session }: { session: string }) {
  const [hearts, setHearts] = useState<number[]>([]);
  const [likes, setLikes] = useState(0);
  const [viewers, setViewers] = useState(1);
  const { guard } = useLock();
  const channel = useRef<ReturnType<ReturnType<typeof getBrowserClient>["channel"]> | null>(null);
  const pop = () => { const id = Math.random(); setLikes((n) => n + 1); setHearts((h) => [...h.slice(-20), id]); };
  useEffect(() => {
    const db = getBrowserClient();
    const ch = db.channel(`live-${session}`, { config: { broadcast: { self: true } } });
    ch.on("broadcast", { event: "like" }, pop)
      .on("presence", { event: "sync" }, () => setViewers(Object.keys(ch.presenceState()).length))
      .subscribe((s: string) => { if (s === "SUBSCRIBED") void ch.track({}); });
    channel.current = ch;
    return () => { void db.removeChannel(ch); };
  }, [session]);
  return (
    <div className="relative flex items-center gap-4 text-sm">
      <span className="rounded bg-red-600 px-2 py-0.5 font-bold">LIVE</span>
      <span className="flex items-center gap-1"><Eye size={16} /> {viewers}</span>
      <button aria-label="Like" onClick={() => { if (!guard("live")) void channel.current?.send({ type: "broadcast", event: "like", payload: {} }); }} className="ms-auto flex items-center gap-1 text-emerald-glow"><Heart fill="currentColor" /> {likes}</button>
      {hearts.map((h) => <motion.span key={h} aria-hidden initial={{ y: 0, opacity: 1 }} animate={{ y: -220, opacity: 0, x: (h - 0.5) * 60 }} transition={{ duration: 2 }} className="pointer-events-none absolute bottom-4 right-6 text-2xl text-emerald-glow">♥</motion.span>)}
    </div>
  );
}
