"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface Props { id?: string; open: boolean; title: string; onClose: () => void; children: ReactNode }

// Side menu for every screen size. It is rendered into <body> because the header uses
// backdrop-filter, which would otherwise trap position:fixed children inside the header.
export default function Drawer({ id, open, title, onClose, children }: Props) {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open || !mounted) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close.current();
      if (e.key !== "Tab" || !panel.current) return;
      // Keep keyboard focus inside the menu while it is open.
      const items = panel.current.querySelectorAll<HTMLElement>("a[href], button, select");
      const first = items[0], last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel.current)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [open, mounted]);

  if (!mounted) return null;
  return createPortal(
    <div className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${open ? "visible" : "invisible"}`}>
      {/* Tapping anywhere outside the panel closes the menu. */}
      <div data-testid="drawer-backdrop" aria-hidden onClick={onClose} className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <div id={id} ref={panel} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}
        className={`absolute inset-y-0 end-0 flex w-80 max-w-[85vw] flex-col border-s border-white/10 bg-obsidian-900 text-ink shadow-2xl outline-none transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"}`}>
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-3">
          <p className="font-display text-lg">{t.brand}</p>
          <button type="button" onClick={onClose} aria-label={t.nav.close} className="rounded p-2 hover:bg-white/10"><X size={22} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 pb-8">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
