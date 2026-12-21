"use client";
import { useLanguage } from "@/hooks/useLanguage";
import type { ContentKind } from "@/types";

export type AdminSection = "overview" | ContentKind | "live" | "users" | "messages" | "logs" | "settings";
const SECTIONS: AdminSection[] = ["overview", "videos", "library", "audioTracks", "archive", "updates", "faqs", "live", "users", "messages", "logs", "settings"];
const EXTRA: Record<string, string> = { live: "Live", users: "Watumiaji", messages: "Ujumbe", logs: "Logs", settings: "Taarifa za site" };

export default function AdminSidebar({ active, onSelect }: { active: AdminSection; onSelect: (s: AdminSection) => void }) {
  const { t } = useLanguage();
  return (
    <nav aria-label={t.admin.title} className="flex gap-1 overflow-x-auto md:flex-col">
      {SECTIONS.map((s) => (
        <button key={s} onClick={() => onSelect(s)} aria-current={active === s ? "page" : undefined}
          className={`whitespace-nowrap rounded-lg px-3 py-2 text-start text-sm ${active === s ? "bg-emerald/15 text-emerald-glow" : "text-ink-dim hover:bg-white/5"}`}>
          {EXTRA[s] ?? t.admin[s as "overview" | ContentKind]}
        </button>
      ))}
    </nav>
  );
}
