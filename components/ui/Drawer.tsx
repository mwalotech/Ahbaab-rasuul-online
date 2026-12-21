"use client";
import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface Props { open: boolean; title: string; onClose: () => void; children: ReactNode }

export default function Drawer({ open, title, onClose, children }: Props) {
  const { t } = useLanguage();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="absolute inset-y-0 end-0 w-72 border-s border-white/10 bg-obsidian-900 p-5 overflow-y-auto">
        <button onClick={onClose} aria-label={t.nav.close} className="mb-4 rounded p-1 hover:bg-white/10"><X size={20} /></button>
        {children}
      </div>
    </div>
  );
}
