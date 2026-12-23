"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Lock, X } from "lucide-react";
import type { LockType } from "@/contexts/LockContext";

const VERB: Record<LockType, string> = { watch: "watching", listen: "listening", read: "reading", download: "downloading", save: "saving your list", live: "joining the Live Session", notify: "getting reminders" };
const BENEFITS = [
  "Watch full videos on Ahbaab TV",
  "Listen to full audio books - Burdah, Al-Hikam, Balagha",
  "Download Qur'an and books from Library",
  "Join Live Sessions, like and comment",
  "Save your progress - Continue where you stopped",
];

// A <dialog> so it sits above the video and book dialogs that are already open.
export default function LockModal({ type, onClose, onLater }: { type: LockType | null; onClose: () => void; onLater: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (type && !d.open) d.showModal();
    if (!type && d.open) d.close();
  }, [type]);
  return (
    <dialog ref={ref} aria-label="This is for Registered Members" onCancel={(e) => { e.preventDefault(); onLater(); }}
      className="m-auto w-[min(92vw,26rem)] overflow-visible bg-transparent p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm">
      {type && (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.45 }}
          className="relative max-h-[90dvh] overflow-y-auto rounded-3xl border border-emerald bg-obsidian-950/90 p-6 text-center shadow-glow backdrop-blur-xl">
          <button onClick={onLater} aria-label="Close" className="absolute right-3 top-3 rounded-full p-3 hover:bg-white/10"><X size={20} /></button>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 1.2, repeat: Infinity }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald text-obsidian-950"><Lock size={30} /></motion.div>
          <h2 className="mt-4 font-display text-2xl">This is for Registered Members</h2>
          <p className="mt-2 text-sm text-ink-dim">Create a FREE account to continue {VERB[type]}</p>
          <ul className="my-4 space-y-2 text-start text-sm">
            {BENEFITS.map((b) => <li key={b} className="flex gap-2"><Check size={18} className="shrink-0 text-emerald-glow" />{b}</li>)}
          </ul>
          <Link href="/register" onClick={onClose} className="btn-primary w-full">Register FREE in 30 Seconds</Link>
          <button onClick={onLater} className="btn-ghost mt-2 w-full">Maybe Later</button>
          <p className="mt-3 text-xs text-ink-dim">No payment. No card needed.</p>
          <p className="mx-auto mt-2 w-fit rounded-full border border-emerald/50 px-3 py-1 text-xs text-emerald-glow">Free Forever - No Payment</p>
        </motion.div>
      )}
    </dialog>
  );
}
