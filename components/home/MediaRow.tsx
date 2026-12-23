"use client";
import Link from "next/link";
export type RowItem = { key: string; title: string; href: string; sub?: string; badge?: string; progress?: number };

export default function MediaRow({ title, items, empty }: { title: string; items: RowItem[]; empty?: string }) {
  if (!items.length && !empty) return null;
  return (
    <section aria-label={title}>
      <h2 className="mb-3 font-display text-2xl">{title}</h2>
      {!items.length ? <p className="text-sm text-ink-dim">{empty}</p> : (
        <div className="flex gap-4 overflow-x-auto p-2">
          {items.map((i) => (
            <Link key={i.key} href={i.href} className="glass relative flex h-36 w-56 shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-deep/60 to-obsidian-950 p-4 transition hover:scale-105 hover:border-emerald hover:shadow-glow">
              {i.badge && <span className={`absolute left-3 top-3 rounded px-2 py-0.5 text-[10px] font-bold ${i.badge === "LIVE" ? "bg-red-600" : "bg-emerald text-obsidian-950"}`}>{i.badge}</span>}
              <span className="line-clamp-2 font-display">{i.title}</span>
              {i.sub && <span className="truncate text-xs text-ink-dim">{i.sub}</span>}
              {!!i.progress && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/15"><span className="block h-full bg-emerald" style={{ width: `${Math.min(100, i.progress * 100)}%` }} /></span>}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
