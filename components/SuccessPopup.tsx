"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function SuccessPopup({ open, name, onClose }: { open: boolean; name: string; onClose: () => void }) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => close.current(), 5000);
    const key = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    window.addEventListener("keydown", key);
    return () => { clearTimeout(timer); window.removeEventListener("keydown", key); };
  }, [open]);
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4">
          <motion.div role="dialog" aria-modal="true" aria-label="Message Received Successfully!" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.6 }} whileHover={{ y: -6, rotateX: 4 }}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-emerald/50 bg-obsidian-950/90 p-7 text-center shadow-glow backdrop-blur-xl">
            <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 p-2"><X size={20} /></button>
            {Array.from({ length: 14 }, (_, i) => (
              <motion.span key={i} aria-hidden className="absolute left-1/2 top-20 h-2 w-2 rounded-full bg-emerald-glow" animate={{ x: Math.cos(i * 0.45) * (60 + (i % 3) * 30), y: Math.sin(i * 0.45) * 80, opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.08 }} />
            ))}
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.7, delay: 0.2 }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-emerald">
              <svg viewBox="0 0 52 52" className="h-16 w-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <path className="tick" pathLength={1} d="M13 27l9 9 17-19" />
              </svg>
            </motion.div>
            <h2 className="mt-5 font-display text-2xl">Message Received Successfully!</h2>
            <p className="mt-2 text-sm text-ink-dim">Jazakumullah Khairan. Your message has been received, we will get back to you soon.</p>
            <p className="mt-3 break-words text-emerald-glow">Thank you, {name}</p>
            <button autoFocus onClick={onClose} className="mt-5 rounded-lg bg-emerald px-6 py-2.5 font-semibold text-obsidian-950 hover:shadow-glow">Got It / Done</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
