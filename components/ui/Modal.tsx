"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface Props { open: boolean; title: string; onClose: () => void; children: ReactNode }

export default function Modal({ open, title, onClose, children }: Props) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={title}
      className="m-auto w-[min(92vw,40rem)] rounded-2xl border border-white/10 bg-obsidian-800 p-0 text-ink backdrop:bg-black/70">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <h2 className="font-display text-lg">{title}</h2>
        <button onClick={onClose} aria-label={t.nav.close} className="rounded p-1 hover:bg-white/10"><X size={18} /></button>
      </div>
      <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>
    </dialog>
  );
}
