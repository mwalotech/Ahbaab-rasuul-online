"use client";
import { useState } from "react";

export default function ShareButtons({ title, path = "", text }: { title: string; path?: string; text?: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.origin + path;
  const body = text ?? title;
  const cls = "rounded-full border border-emerald/40 px-3 py-1.5 text-xs text-emerald-glow hover:shadow-glow";
  return (
    <div className="flex flex-wrap gap-2">
      <button className={cls} onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${body}\n${url()}`)}`, "_blank", "noopener")}>WhatsApp</button>
      <button className={cls} onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(url())}&text=${encodeURIComponent(body)}`, "_blank", "noopener")}>Telegram</button>
      <button className={cls} onClick={async () => { try { await navigator.clipboard.writeText(path ? url() : `${body}\n${url()}`); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }}>{copied ? "Copied ✓" : path ? "Copy Link" : "Copy"}</button>
    </div>
  );
}
