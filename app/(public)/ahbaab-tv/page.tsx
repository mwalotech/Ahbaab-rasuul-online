"use client";
import { useMemo, useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { catLabel, matchesQuery } from "@/lib/utils";
import type { VideoItem } from "@/types";
import VideoCard from "@/components/media/VideoCard";
import VideoPlayer from "@/components/media/VideoPlayer";
import { Input } from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";

export default function AhbaabTvPage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<VideoItem | null>(null);

  const categories = useMemo(() => Array.from(new Set(state.videos.map((v) => v.category))), [state.videos]);
  const filtered = state.videos.filter((v) => (cat === "all" || v.category === cat) && matchesQuery(q, v.title, v.description));
  const featured = state.videos.find((v) => v.featured);
  const rows = categories.map((c) => ({ c, items: filtered.filter((v) => v.category === c) })).filter((r) => r.items.length);

  return (
    <div>
      <h1 className="page-title">{t.tv.title}</h1>
      {featured && (
        <button onClick={() => setSelected(featured)} className="glass mt-4 mb-8 block w-full rounded-2xl p-6 text-start hover:border-emerald/50">
          <p className="text-sm text-emerald-glow">{t.tv.featured}</p>
          <h2 className="font-display text-2xl">{featured.title}</h2>
          <p className="mt-1 max-w-xl text-sm text-ink-dim">{featured.description}</p>
        </button>
      )}
      <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto]">
        <Input label={t.common.search} type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        <div role="group" aria-label={t.tv.categories} className="flex flex-wrap items-end gap-2">
          {["all", ...categories].map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-3 py-1.5 text-sm ${cat === c ? "border-emerald bg-emerald/15 text-emerald-glow" : "border-white/15 text-ink-dim hover:text-ink"}`}>
              {c === "all" ? t.common.all : catLabel(t.categories, c)}
            </button>
          ))}
        </div>
      </div>
      {rows.length === 0 ? <EmptyState message={t.common.noResults} /> : rows.map(({ c, items }) => (
        <section key={c} className="mb-8" aria-label={catLabel(t.categories, c)}>
          <h2 className="mb-3 font-display text-xl">{catLabel(t.categories, c)}</h2>
          <div className="flex snap-x gap-4 overflow-x-auto pb-2">{items.map((v) => <VideoCard key={v.id} video={v} onSelect={setSelected} />)}</div>
        </section>
      ))}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? t.tv.player}>
        {selected && <><VideoPlayer video={selected} /><p className="mt-3 text-sm text-ink-dim">{selected.description}</p></>}
      </Modal>
    </div>
  );
}
